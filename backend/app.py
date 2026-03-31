from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_db_connection, init_db
from dotenv import load_dotenv
import os
from werkzeug.security import generate_password_hash, check_password_hash
import os
import sqlite3
import jwt
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app) # Enable CORS for all routes
load_dotenv()
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY') # In production, use a secure env variable

# Helper function to convert sqlite3.Row objects to dicts
def row_to_dict(row):
    return dict(row)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"}), 200
    

# ----- AUTH ENDPOINTS --
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    conn = get_db_connection()
    user = conn.execute(
        'SELECT * FROM users WHERE email = ?', (email,)
    ).fetchone()
    conn.close()

    is_valid = False
    if user:
        # Check if it's a werkzeug hash or a plaintext dev password
        if user['password_hash'].startswith('scrypt:') or user['password_hash'].startswith('pbkdf2:'):
            is_valid = check_password_hash(user['password_hash'], password)
        else:
            is_valid = (user['password_hash'] == password)

    if is_valid:
        token = jwt.encode({
            'user_id': user['id'],
            'role': user['role'],
            'exp': datetime.utcnow() + timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm='HS256')

        return jsonify({
            "message": "Login successful",
            "token": token,
            "user": {
                "id": user['id'],
                "name": user['name'],
                "email": user['email'],
                "role": user['role']
            }
        }), 200
    else:
        return jsonify({"message": "Invalid credentials"}), 401

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'MEMBER')

    if not email or not password or not name:
        return jsonify({"message": "Missing required fields"}), 400

    conn = get_db_connection()
    existing_user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    if existing_user:
        conn.close()
        return jsonify({"message": "Email already exists"}), 400

    hashed_password = generate_password_hash(password)
    cur = conn.cursor()
    cur.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
               (name, email, hashed_password, role))
    conn.commit()
    user_id = cur.lastrowid
    conn.close()

    return jsonify({"message": "User registered successfully", "user_id": user_id}), 201

# ----- SUPER ADMIN ENDPOINTS -----
@app.route('/api/super-admin/gyms', methods=['GET'])
def get_all_gyms():
    conn = get_db_connection()
    gyms = conn.execute('SELECT * FROM gyms').fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in gyms]), 200

@app.route('/api/super-admin/users', methods=['GET'])
def get_all_users():
    conn = get_db_connection()
    users = conn.execute('SELECT id, name, email, role, created_at FROM users').fetchall()
    conn.close()
    return jsonify([row_to_dict(row) for row in users]), 200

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
    app.run(debug=True, port=5000)
