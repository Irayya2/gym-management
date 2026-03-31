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
    
    # Insert some dummy default users if empty
    cur = conn.cursor()
    cur.execute("SELECT COUNT(*) FROM users")
    if cur.fetchone()[0] == 0:
        # Passwords should be hashed in real logic, but for stub we use plain text 'password'
        cur.executescript("""
            INSERT INTO users (name, email, password_hash, role) VALUES ('Admin User', 'admin@gym.com', 'password', 'SUPER_ADMIN');
            INSERT INTO users (name, email, password_hash, role) VALUES ('Sarah Chen', 'sarah@gym.com', 'password', 'GYM_ADMIN');
            INSERT INTO users (name, email, password_hash, role) VALUES ('Alex Thompson', 'alex@gym.com', 'password', 'MEMBER');
            INSERT INTO users (name, email, password_hash, role) VALUES ('Chris Hemsworth', 'chris@gym.com', 'password', 'TRAINER');
            
            INSERT INTO gyms (name, owner_id) VALUES ('Biceps Gym', 2);
            INSERT INTO branches (gym_id, name, location, phone) VALUES (1, 'Downtown Branch', '123 Main St, City', '555-0100');
            
            INSERT INTO gym_members (user_id, gym_id, branch_id, status) VALUES (3, 1, 1, 'ACTIVE');
        """)
    
    conn.commit()
    conn.close()

if __name__ == '__main__':
    init_db()
    print(f"Database initialized successfully at {DB_PATH}.")
