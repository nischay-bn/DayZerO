const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database (will create dayzer0.db if it doesn't exist)
const dbPath = path.resolve(__dirname, 'dayzer0.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create tables if they don't exist
        db.serialize(() => {
            // Students Table
            db.run(`
                CREATE TABLE IF NOT EXISTS students (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    usn TEXT UNIQUE NOT NULL,
                    department TEXT NOT NULL,
                    password TEXT NOT NULL,
                    avatar_url TEXT
                )
            `, (err) => {
                if (!err) {
                    // Try to add column if table already exists
                    db.run("ALTER TABLE students ADD COLUMN avatar_url TEXT", (alterErr) => {
                        // ignore error if column already exists
                    });
                }
            });

            // Admins Table
            db.run(`
                CREATE TABLE IF NOT EXISTS admins (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    department TEXT UNIQUE NOT NULL,
                    access_code TEXT NOT NULL
                )
            `);

            // Companies Table
            db.run(`
                CREATE TABLE IF NOT EXISTS companies (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    company_name TEXT NOT NULL,
                    official_email TEXT UNIQUE NOT NULL,
                    password TEXT NOT NULL,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            // Job Applications Table
            db.run(`
                CREATE TABLE IF NOT EXISTS job_applications (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id INTEGER NOT NULL,
                    company_id INTEGER NOT NULL,
                    status TEXT DEFAULT 'pending',
                    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY(student_id) REFERENCES students(id),
                    FOREIGN KEY(company_id) REFERENCES companies(id)
                )
            `);

            // Company Subscriptions Table
            db.run(`
                CREATE TABLE IF NOT EXISTS company_subscriptions (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id INTEGER NOT NULL,
                    company_id INTEGER NOT NULL,
                    subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY(student_id) REFERENCES students(id),
                    FOREIGN KEY(company_id) REFERENCES companies(id),
                    UNIQUE(student_id, company_id)
                )
            `);

            // Student Metrics (to mirror app.studentMetrics and progress)
            db.run(`
                CREATE TABLE IF NOT EXISTS student_metrics (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id INTEGER NOT NULL,
                    courses_completed INTEGER DEFAULT 0,
                    tasks_completed INTEGER DEFAULT 0,
                    tasks_failed INTEGER DEFAULT 0,
                    time_taken_hrs INTEGER DEFAULT 0,
                    bounties_completed INTEGER DEFAULT 0,
                    accuracy_percentage INTEGER DEFAULT 0,
                    FOREIGN KEY(student_id) REFERENCES students(id)
                )
            `);

            db.run(`
                CREATE TABLE IF NOT EXISTS innovative_ideas (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id INTEGER NOT NULL,
                    student_name TEXT NOT NULL,
                    title TEXT NOT NULL,
                    description TEXT NOT NULL,
                    email TEXT NOT NULL,
                    pdf_path TEXT NOT NULL,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY(student_id) REFERENCES students(id)
                )
            `);

            db.run(`
                CREATE TABLE IF NOT EXISTS notifications (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    recipient_id INTEGER NOT NULL,
                    sender_id INTEGER NOT NULL,
                    sender_name TEXT NOT NULL,
                    idea_title TEXT NOT NULL,
                    message TEXT NOT NULL,
                    is_read BOOLEAN DEFAULT 0,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY(recipient_id) REFERENCES students(id),
                    FOREIGN KEY(sender_id) REFERENCES students(id)
                )
            `);

            // Seed Admins if table is empty
            db.get("SELECT COUNT(*) AS count FROM admins", (err, row) => {
                if (row && row.count === 0) {
                    const stmt = db.prepare("INSERT INTO admins (department, access_code) VALUES (?, ?)");
                    stmt.run('Computer Science', 'CS9A27');
                    stmt.run('Information Science', 'IS4B81');
                    stmt.run('Mechanical', 'ME7C39');
                    stmt.run('Civil', 'CV2D64');
                    stmt.run('Electronics', 'EC5E92');
                    stmt.run('Cybersecurity', 'CY8F17');
                    stmt.finalize();
                    console.log('Seeded initial admin access codes.');
                }
            });
            
            // Seed a test student if table is empty
            db.get("SELECT COUNT(*) AS count FROM students", (err, row) => {
                if (row && row.count === 0) {
                    // Password is 'Password123!' (In production, use bcrypt hash here instead of plain text or simple hash)
                    // We'll store plaintext for the seed for simplicity, but the API will hash new registrations.
                    db.run("INSERT INTO students (name, usn, department, password) VALUES (?, ?, ?, ?)", 
                        ['John Doe', '1XX21CS001', 'Computer Science', 'Password123!'], function(err) {
                            if(!err) {
                                db.run("INSERT INTO student_metrics (student_id, courses_completed, tasks_completed, time_taken_hrs, accuracy_percentage) VALUES (?, ?, ?, ?, ?)",
                                [this.lastID, 12, 18, 45, 94]);
                                console.log('Seeded initial test student.');
                            }
                    });
                }
            });
        });
    }
});

module.exports = db;
