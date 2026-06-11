-- This table is used to store all users of the system like admins, trainers, staff, and members
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- This is a unique ID for each user and it increases automatically
    name TEXT NOT NULL, -- This stores the name of the user and it cannot be empty
    email TEXT UNIQUE NOT NULL, -- This stores the email of the user, it must be unique and cannot be empty
    password_hash TEXT NOT NULL, -- This stores the encrypted password of the user for security purpose
    role TEXT NOT NULL CHECK(role IN ('SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'STAFF', 'MEMBER', 'GYM_WORKER', 'BUILDER')), -- This defines what type of user it is
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK(status IN ('PENDING', 'ACTIVE', 'REJECTED')), -- Approval status controlled by admin
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- This stores the time when the user was created
);

-- This table is used to store gym details, each gym belongs to an owner (admin user)
CREATE TABLE IF NOT EXISTS gyms (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for each gym
    name TEXT NOT NULL, -- Name of the gym
    owner_id INTEGER NOT NULL, -- This links to the user who owns the gym
    status TEXT DEFAULT 'ACTIVE', -- Status of the gym like ACTIVE or INACTIVE
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Time when gym was created
    FOREIGN KEY (owner_id) REFERENCES users(id) -- This connects owner_id to users table
);

-- This table is used to store multiple branches of a gym with location and contact details
CREATE TABLE IF NOT EXISTS branches (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for each branch
    gym_id INTEGER NOT NULL, -- This connects branch to a specific gym
    name TEXT NOT NULL, -- Name of the branch
    location TEXT NOT NULL, -- Location of the branch
    phone TEXT, -- Contact phone number of the branch
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Time when branch was created
    FOREIGN KEY (gym_id) REFERENCES gyms(id) -- Connects branch to gym
);

-- This section is about subscription plans and memberships

-- This table stores subscription plans offered by the platform to gym owners
CREATE TABLE IF NOT EXISTS platform_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for each platform plan
    name TEXT NOT NULL, -- Name of the plan
    price REAL NOT NULL, -- Price of the plan
    duration_months INTEGER NOT NULL, -- Duration of plan in months
    features TEXT, -- Features of the plan (can be stored as text or JSON)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Time when plan was created
);

-- This table stores which gym has taken which platform plan and its duration
CREATE TABLE IF NOT EXISTS gym_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for subscription
    gym_id INTEGER NOT NULL, -- Gym which is subscribed
    plan_id INTEGER NOT NULL, -- Plan that is subscribed
    start_date DATE NOT NULL, -- Subscription start date
    end_date DATE NOT NULL, -- Subscription end date
    status TEXT DEFAULT 'ACTIVE', -- Status like ACTIVE or EXPIRED
    FOREIGN KEY (gym_id) REFERENCES gyms(id),
    FOREIGN KEY (plan_id) REFERENCES platform_plans(id)
);

-- This table stores membership plans created by gyms for their members
CREATE TABLE IF NOT EXISTS gym_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for gym plan
    gym_id INTEGER NOT NULL, -- Gym which offers this plan
    name TEXT NOT NULL, -- Plan name
    price REAL NOT NULL, -- Plan price
    duration_months INTEGER NOT NULL, -- Duration of plan
    features TEXT, -- Features of the plan
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gym_id) REFERENCES gyms(id)
);

-- This table stores all members who joined a gym and their subscription details
CREATE TABLE IF NOT EXISTS gym_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID for member record
    user_id INTEGER NOT NULL, -- Reference to user table
    gym_id INTEGER NOT NULL, -- Gym where member is registered
    branch_id INTEGER NOT NULL, -- Branch where member goes
    plan_id INTEGER, -- Plan taken by member
    start_date DATE, -- Membership start date
    end_date DATE, -- Membership end date
    status TEXT DEFAULT 'ACTIVE', -- Status of membership
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (gym_id) REFERENCES gyms(id),
    FOREIGN KEY (branch_id) REFERENCES branches(id),
    FOREIGN KEY (plan_id) REFERENCES gym_plans(id)
);

-- This table is used to store staff and trainers working in a gym
CREATE TABLE IF NOT EXISTS gym_staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique ID
    user_id INTEGER NOT NULL, -- Reference to user
    gym_id INTEGER NOT NULL, -- Gym where they work
    branch_id INTEGER NOT NULL, -- Branch where they work
    specialization TEXT, -- Trainer specialization (like cardio, strength, etc.)
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (gym_id) REFERENCES gyms(id),
    FOREIGN KEY (branch_id) REFERENCES branches(id)
);

-- This table stores classes like yoga, cardio, etc. conducted in the gym
CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- Unique class ID
    branch_id INTEGER NOT NULL, -- Branch where class is conducted
    trainer_id INTEGER NOT NULL, -- Trainer who conducts class
    name TEXT NOT NULL, -- Class name
    description TEXT, -- Description of class
    schedule_time DATETIME NOT NULL, -- Time when class happens
    capacity INTEGER NOT NULL, -- Maximum number of people allowed
    FOREIGN KEY (branch_id) REFERENCES branches(id),
    FOREIGN KEY (trainer_id) REFERENCES users(id)
);

-- This table stores booking of members into classes
CREATE TABLE IF NOT EXISTS class_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL, -- Class that is booked
    member_id INTEGER NOT NULL, -- Member who booked
    booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Time of booking
    status TEXT DEFAULT 'BOOKED', -- Booking status
    FOREIGN KEY (class_id) REFERENCES classes(id),
    FOREIGN KEY (member_id) REFERENCES users(id)
);

-- This table tracks attendance of users in gym branches
CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL, -- User who checked in
    branch_id INTEGER NOT NULL, -- Branch where attendance is recorded
    check_in DATETIME NOT NULL, -- Check-in time
    check_out DATETIME, -- Check-out time
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (branch_id) REFERENCES branches(id)
);

-- This table stores gym equipment details and their condition
CREATE TABLE IF NOT EXISTS equipment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    branch_id INTEGER NOT NULL, -- Branch where equipment is located
    name TEXT NOT NULL, -- Equipment name
    status TEXT DEFAULT 'WORKING', -- Status like WORKING, MAINTENANCE, BROKEN
    last_maintenance DATE, -- Last maintenance date
    FOREIGN KEY (branch_id) REFERENCES branches(id)
);

-- This table stores workout plans assigned by trainers to members
CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER NOT NULL, -- Member who follows workout
    trainer_id INTEGER NOT NULL, -- Trainer who created workout
    title TEXT NOT NULL, -- Workout title
    description TEXT NOT NULL, -- Workout details
    status TEXT DEFAULT 'ACTIVE', -- Status of workout
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES users(id),
    FOREIGN KEY (trainer_id) REFERENCES users(id)
);

-- This table stores diet plans assigned to members by trainers
CREATE TABLE IF NOT EXISTS diet_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER NOT NULL,
    trainer_id INTEGER NOT NULL,
    title TEXT NOT NULL, -- Diet plan title
    details TEXT NOT NULL, -- Full diet details
    status TEXT DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES users(id),
    FOREIGN KEY (trainer_id) REFERENCES users(id)
);

-- This table tracks progress of members like weight, fat percentage, etc.
CREATE TABLE IF NOT EXISTS member_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER NOT NULL,
    date DATE NOT NULL, -- Date of progress record
    weight REAL, -- Member weight
    body_fat_percentage REAL, -- Body fat percentage
    notes TEXT, -- Additional notes
    FOREIGN KEY (member_id) REFERENCES users(id)
);

-- This table stores payment details for both gym and platform subscriptions
CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL, -- User who made payment
    amount REAL NOT NULL, -- Payment amount
    payment_type TEXT NOT NULL, -- Type like PLATFORM_SUB, GYM_SUB, ONE_TIME
    status TEXT DEFAULT 'COMPLETED', -- Payment status
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Payment time
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- This table stores tokens used for setting up or resetting user passwords
CREATE TABLE IF NOT EXISTS password_setup_tokens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at DATETIME NOT NULL,
    used BOOLEAN DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
);