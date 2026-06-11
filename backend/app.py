from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail, Message
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity, get_jwt
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from database import get_db_connection, init_db
from dotenv import load_dotenv
import os
from functools import wraps
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
import bcrypt
import uuid
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app, supports_credentials=True)
load_dotenv()
print(f"DEBUG: Email User is {os.getenv('SMTP_USER')}") # This helps you see if the file is loading
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY') or 'super-secret-key'  # fallback for local
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY') or app.config['SECRET_KEY']

# Rate limiter
limiter = Limiter(get_remote_address, app=app, default_limits=["200 per day", "50 per hour"])

# Email configuration for flask-mail
app.config['MAIL_SERVER'] = os.getenv('SMTP_HOST', 'localhost')
app.config['MAIL_PORT'] = int(os.getenv('SMTP_PORT', '587'))
app.config['MAIL_USERNAME'] = os.getenv('SMTP_USER')
app.config['MAIL_PASSWORD'] = os.getenv('SMTP_PASS')
app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() in ('true', '1', 'yes')
app.config['MAIL_USE_SSL'] = os.getenv('MAIL_USE_SSL', 'False').lower() in ('true', '1', 'yes')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('FROM_EMAIL', 'noreply@gymplatform.local')

mail = Mail(app)
jwt = JWTManager(app)

# Helper function to convert sqlite3.Row objects to dicts
def row_to_dict(row):
    return dict(row)


def send_email(subject, body, recipients):
    if not recipients:
        return

    try:
        msg = Message(subject, recipients=recipients, body=body)
        mail.send(msg)
    except Exception as e:
        print('Flask-Mail send failed:', e)
        print('Falling back to debug output')
        print('Email to:', recipients)
        print('Subject:', subject)
        print('Body:', body)


def send_password_setup_email(email, token):
    link = f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/set-password?token={token}"
    subject = 'Set Your Password'
    body = f"Click to set password: {link}\n\nThis link expires in 24 hours."
    send_email(subject, body, [email])


def role_required(*allowed_roles):
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            claims = get_jwt()
            if not claims or claims.get('role') not in allowed_roles:
                return jsonify({"error": "Unauthorized — insufficient role"}), 403
            return fn(*args, **kwargs)
        return decorator
    return wrapper
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"}), 200
    

# ----- AUTH ENDPOINTS --
@app.route('/api/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    conn = get_db_connection()
    user = conn.execute('SELECT id, name, email, role, status, created_at FROM users WHERE id = ?', (user_id,)).fetchone()
    conn.close()
    if not user:
        return jsonify({"message": "User not found"}), 404
    return jsonify(row_to_dict(user)), 200


@app.route('/api/auth/login', methods=['POST'])
@limiter.limit('5 per minute')
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    conn.close()

    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    if user['status'] == 'PENDING':
        return jsonify({"message": "Your account is pending approval. Please wait for admin approval.", "status": "pending"}), 403
    elif user['status'] == 'REJECTED':
        return jsonify({"message": "Access denied. Your registration request was not approved.", "status": "rejected"}), 403
    elif user['status'] != 'ACTIVE':
        return jsonify({"message": "Account not active. Please contact support.", "status": "inactive"}), 403

    user_password_hash = user['password_hash'] or ''
    is_valid = False

    if not user_password_hash:
        return jsonify({"message": "Password not set. Check your email for the setup link."}), 401

    try:
        if user_password_hash.startswith('scrypt:') or user_password_hash.startswith('pbkdf2:'):
            is_valid = check_password_hash(user_password_hash, password)
        elif user_password_hash.startswith('$2'):
            is_valid = bcrypt.checkpw(password.encode('utf-8'), user_password_hash.encode('utf-8'))
        else:
            is_valid = False  # Never accept plaintext comparison
    except Exception:
        is_valid = False

    if not is_valid:
        return jsonify({"message": "Invalid credentials"}), 401

    access_token = create_access_token(identity=str(user['id']), additional_claims={"role": user['role']})

    return jsonify({
        "message": "Login successful",
        "access_token": access_token,
        "user": {
            "id": user['id'],
            "name": user['name'],
            "email": user['email'],
            "role": user['role']
        }
    }), 200

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')

    if not name or not email:
        return jsonify({"message": "Missing required fields"}), 400

    conn = get_db_connection()
    existing_user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    if existing_user:
        conn.close()
        return jsonify({"message": "Email already exists"}), 400

    cur = conn.cursor()
    cur.execute('INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)',
               (name, email, '', 'MEMBER', 'PENDING'))
    conn.commit()
    user_id = cur.lastrowid
    conn.close()

    # Notify super admins that a new registration is awaiting approval
    admin_conn = get_db_connection()
    super_admins = admin_conn.execute('SELECT email FROM users WHERE role = ? AND status = ?', ('SUPER_ADMIN', 'ACTIVE')).fetchall()
    admin_conn.close()
    admin_emails = [a['email'] for a in super_admins]

    if admin_emails:
        subject = 'New User Registration Requires Approval'
        body = f"A new user has requested registration and is awaiting approval.\n\nName: {name}\nEmail: {email}\nUser ID: {user_id}\n\nPlease review this request in the Admin Console."
        send_email(subject, body, admin_emails)

    return jsonify({"message": "Registration submitted. Wait for admin approval."}), 201


@app.route('/signup', methods=['POST'])
@app.route('/api/auth/register', methods=['POST'])
def register_with_password():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not email or not password or not name:
        return jsonify({"message": "Missing required fields"}), 400

    conn = get_db_connection()
    existing_user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    if existing_user:
        conn.close()
        return jsonify({"message": "Email already exists"}), 400

    hashed_password = generate_password_hash(password)
    cur = conn.cursor()
    cur.execute('INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)',
               (name, email, hashed_password, 'MEMBER', 'PENDING'))
    conn.commit()
    user_id = cur.lastrowid
    conn.close()

    admin_conn = get_db_connection()
    super_admins = admin_conn.execute('SELECT email FROM users WHERE role = ? AND status = ?', ('SUPER_ADMIN', 'ACTIVE')).fetchall()
    admin_conn.close()
    admin_emails = [a['email'] for a in super_admins]

    if admin_emails:
        subject = 'New User Registration Requires Approval'
        body = f"A new user has registered and is awaiting your approval.\n\nName: {name}\nEmail: {email}\nUser ID: {user_id}\n\nPlease review and approve/reject them from the Admin Dashboard."
        send_email(subject, body, admin_emails)

    return jsonify({"message": "User registered successfully and pending admin approval", "user_id": user_id}), 201

# ----- SUPER ADMIN ENDPOINTS -----
@app.route('/api/super-admin/gyms', methods=['GET'])
@jwt_required()
@role_required('SUPER_ADMIN')
def get_all_gyms():
    conn = get_db_connection()
    gyms = conn.execute('SELECT * FROM gyms').fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in gyms]), 200

@app.route('/admin/users', methods=['GET'])
@app.route('/api/super-admin/users', methods=['GET'])
@jwt_required()
@role_required('SUPER_ADMIN')
def get_all_users():
    conn = get_db_connection()
    users = conn.execute('SELECT id, name, email, role, status, created_at FROM users').fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in users]), 200

@app.route('/api/super-admin/pending-users', methods=['GET'])
@jwt_required()
@role_required('SUPER_ADMIN')
def get_pending_users():
    conn = get_db_connection()
    users = conn.execute('SELECT id, name, email, role, status, created_at FROM users WHERE status = ?', ('PENDING',)).fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in users]), 200

@app.route('/admin/approve/<int:user_id>', methods=['POST', 'PATCH'])
@app.route('/api/super-admin/users/<int:user_id>/approve', methods=['POST', 'PATCH'])
@jwt_required()
@role_required('SUPER_ADMIN')
def approve_user(user_id):
    data = request.json or {}
    requested_role = data.get('role')
    valid_roles = ('SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'STAFF', 'MEMBER', 'GYM_WORKER', 'BUILDER')

    if requested_role and requested_role not in valid_roles:
        return jsonify({"message": f"Role must be one of {valid_roles}"}), 400

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
    if not user:
        conn.close()
        return jsonify({"message": "User not found"}), 404

    role_to_assign = requested_role if requested_role else user['role']

    conn.execute('UPDATE users SET role = ?, status = ? WHERE id = ?', (role_to_assign, 'ACTIVE', user_id))
    conn.commit()
    conn.close()

    # Notify user via email about approved role
    subject = 'Your account has been verified successfully'
    body = f"Hi {user['name']},\n\nYour account has been verified successfully.\nYour role: {role_to_assign}\nYour username/email: {user['email']}\n\nYou can now log in to the system.\n\nRegards,\nAdmin Team"
    send_email(subject, body, [user['email']])

    return jsonify({"message": "User approved and role assigned successfully"}), 200


@app.route('/admin/approve/<int:user_id>', methods=['POST'])
@jwt_required()
@role_required('SUPER_ADMIN')
def admin_approve_user(user_id):
    data = request.json or {}
    requested_role = data.get('role')

    valid_roles = ('SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'STAFF', 'MEMBER', 'GYM_WORKER', 'BUILDER')
    if requested_role and requested_role not in valid_roles:
        return jsonify({"message": f"Role must be one of {valid_roles}"}), 400

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
    if not user:
        conn.close()
        return jsonify({"message": "User not found"}), 404

    role_to_assign = requested_role if requested_role else user['role']
    conn.execute('UPDATE users SET role = ?, status = ? WHERE id = ?', (role_to_assign, 'ACTIVE', user_id))
    conn.commit()

    # generate setup token for password creation
    token = str(uuid.uuid4())
    expires_at = datetime.utcnow() + timedelta(hours=24)

    # store token
    conn.execute(
        'INSERT INTO password_setup_tokens (user_id, token, expires_at, used) VALUES (?, ?, ?, ?)',
        (user_id, token, expires_at.isoformat(), 0)
    )
    conn.commit()
    conn.close()

    # send email with setup link
    user_email = user['email']
    subject = 'Your account has been approved - set up your password'
    setup_link = f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/set-password/{token}"
    body = f"Hi {user['name']},\n\nYour account has been approved. Please set your password using the link below (valid for 24 hours):\n\n{setup_link}\n\nIf you did not request this, please ignore this email.\n\nRegards,\nAdmin Team"
    send_email(subject, body, [user_email])

    return jsonify({"message": "User approved & password setup email sent", "token": token}), 200


@app.route('/set-password', methods=['POST'])
def set_password():
    data = request.json
    token = data.get('token')
    password = data.get('password')

    if not token or not password:
        return jsonify({"message": "Token and password are required"}), 400

    conn = get_db_connection()
    token_record = conn.execute('SELECT * FROM password_setup_tokens WHERE token = ?', (token,)).fetchone()
    if not token_record:
        conn.close()
        return jsonify({"message": "Invalid token"}), 400

    if token_record['used']:
        conn.close()
        return jsonify({"message": "Token has already been used"}), 400

    expires_at = datetime.fromisoformat(token_record['expires_at'])
    if datetime.utcnow() > expires_at:
        conn.close()
        return jsonify({"message": "Token has expired"}), 400

    # hash new password
    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode('utf-8')

    # update user password and status
    user_id = token_record['user_id']
    conn.execute('UPDATE users SET password_hash = ?, status = ? WHERE id = ?', (hashed, 'ACTIVE', user_id))

    # mark token used
    conn.execute('UPDATE password_setup_tokens SET used = 1 WHERE id = ?', (token_record['id'],))

    conn.commit()
    conn.close()

    return jsonify({"message": "Password set successfully"}), 200

@app.route('/admin/reject/<int:user_id>', methods=['POST', 'PATCH'])
@app.route('/api/super-admin/users/<int:user_id>/reject', methods=['POST', 'PATCH'])
@jwt_required()
@role_required('SUPER_ADMIN')
def reject_user(user_id):
    data = request.json or {}
    reason = data.get('reason', 'None provided')
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
    if not user:
        conn.close()
        return jsonify({"message": "User not found"}), 404

    conn.execute('UPDATE users SET status = ? WHERE id = ?', ('REJECTED', user_id))
    conn.commit()
    conn.close()

    subject = 'Account Rejected'
    body = f"Hi {user['name']},\n\nYour registration request has been rejected.\nReason: {reason}\n\nRegards,\nAdmin Team"
    send_email(subject, body, [user['email']])

    return jsonify({"message": "User rejected successfully"}), 200

# ----- GYM ADMIN ENDPOINTS -----
@app.route('/api/gym-admin/members', methods=['GET'])
def get_gym_members():
    # In a real app, authorize user and fetch their gym_id
    gym_id = request.args.get('gym_id', 1) 
    conn = get_db_connection()
    query = '''
    SELECT users.id, users.name, users.email, gym_members.status, gym_members.start_date
    FROM gym_members 
    JOIN users ON gym_members.user_id = users.id 
    WHERE gym_members.gym_id = ?
    '''
    members = conn.execute(query, (gym_id,)).fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in members]), 200

@app.route('/api/gym-admin/branches', methods=['GET', 'POST'])
def gym_branches():
    conn = get_db_connection()
    if request.method == 'GET':
        gym_id = request.args.get('gym_id', 1)
        branches = conn.execute('SELECT * FROM branches WHERE gym_id = ?', (gym_id,)).fetchall()
        conn.close()
        return jsonify([row_to_dict(row) for row in branches]), 200
    
    elif request.method == 'POST':
        data = request.json
        cur = conn.cursor()
        cur.execute('INSERT INTO branches (gym_id, name, location, phone) VALUES (?, ?, ?, ?)',
                    (data.get('gym_id', 1), data['name'], data['location'], data.get('phone', '')))
        conn.commit()
        branch_id = cur.lastrowid
        conn.close()
        return jsonify({"message": "Branch created", "id": branch_id}), 201

# ----- MEMBER ENDPOINTS -----
@app.route('/api/member/profile/<int:user_id>', methods=['GET'])
def get_member_profile(user_id):
    conn = get_db_connection()
    user = conn.execute('SELECT id, name, email, role FROM users WHERE id = ?', (user_id,)).fetchone()
    membership = conn.execute('SELECT gym_id, branch_id, status FROM gym_members WHERE user_id = ?', (user_id,)).fetchone()
    conn.close()
    
    if user:
        result = row_to_dict(user)
        if membership:
            result['membership'] = row_to_dict(membership)
        return jsonify(result), 200
    return jsonify({"message": "User not found"}), 404

# ----- TRAINER ENDPOINTS -----
@app.route('/api/trainer/workouts', methods=['POST'])
def create_workout():
    data = request.json
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('INSERT INTO workouts (member_id, trainer_id, title, description) VALUES (?, ?, ?, ?)',
               (data['member_id'], data['trainer_id'], data['title'], data['description']))
    conn.commit()
    workout_id = cur.lastrowid
    conn.close()
    return jsonify({"message": "Workout created", "id": workout_id}), 201


if __name__ == '__main__':
    # Initialize DB on startup
    db_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'database', 'gym_platform.db')
    if not os.path.exists(db_path):
        init_db()
    app.run(debug=True, port=5001)
