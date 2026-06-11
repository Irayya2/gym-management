import sqlite3
import os

DB_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'database')
DB_PATH = os.path.join(DB_DIR, 'gym_platform.db')
SCHEMA_PATH = os.path.join(DB_DIR, 'schema.sql')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    if not os.path.exists(DB_DIR):
        os.makedirs(DB_DIR)

    conn = get_db_connection()
    with open(SCHEMA_PATH, 'r') as f:
        schema_script = f.read()
    
    conn.executescript(schema_script)

    # Ensure the schema has required fields for migrations from older databases
    pragma_info = conn.execute("PRAGMA table_info(users)").fetchall()
    existing_columns = {row[1] for row in pragma_info}
    if 'status' not in existing_columns:
        conn.execute("ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT 'PENDING'")
    if 'role' not in existing_columns:
        conn.execute("ALTER TABLE users ADD COLUMN role TEXT DEFAULT NULL")

    # Insert some dummy default users if empty
    cur = conn.cursor()
    cur.execute("SELECT COUNT(*) FROM users")
    if cur.fetchone()[0] == 0:
        from werkzeug.security import generate_password_hash
        hashed_pw = generate_password_hash('password')
        cur.execute("INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)",
                    ('Admin User', 'admin@gym.com', hashed_pw, 'SUPER_ADMIN', 'ACTIVE'))
        cur.execute("INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)",
                    ('Sarah Chen', 'sarah@gym.com', hashed_pw, 'GYM_ADMIN', 'ACTIVE'))
        cur.execute("INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)",
                    ('Alex Thompson', 'alex@gym.com', hashed_pw, 'MEMBER', 'ACTIVE'))
        cur.execute("INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)",
                    ('Chris Hemsworth', 'chris@gym.com', hashed_pw, 'TRAINER', 'ACTIVE'))
        
        cur.execute("INSERT INTO gyms (name, owner_id) VALUES ('Biceps Gym', 2)")
        cur.execute("INSERT INTO branches (gym_id, name, location, phone) VALUES (1, 'Downtown Branch', '123 Main St, City', '555-0100')")
        
        cur.execute("INSERT INTO gym_members (user_id, gym_id, branch_id, status) VALUES (3, 1, 1, 'ACTIVE')")
    
    conn.commit()
    conn.close()

if __name__ == '__main__':
    init_db()
    print(f"Database initialized successfully at {DB_PATH}.")
