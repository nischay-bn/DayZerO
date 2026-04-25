const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'))
    }
});
const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDFs are allowed.'));
        }
    }
});

const imageUpload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only images are allowed.'));
        }
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../')));

// --- Authentication Endpoints ---

// Register Student
app.post('/api/auth/register', async (req, res) => {
    const { name, usn, department, password } = req.body;
    
    if (!name || !usn || !department || !password) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        db.run(
            'INSERT INTO students (name, usn, department, password) VALUES (?, ?, ?, ?)',
            [name, usn, department, hashedPassword],
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ error: 'USN already exists.' });
                    }
                    return res.status(500).json({ error: err.message });
                }
                
                const studentId = this.lastID;
                // Initialize metrics for the new student
                db.run(
                    'INSERT INTO student_metrics (student_id) VALUES (?)',
                    [studentId],
                    (err2) => {
                        if (err2) console.error('Error creating metrics:', err2.message);
                    }
                );
                
                res.status(201).json({ message: 'Student registered successfully', studentId });
            }
        );
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Login (Student or Admin)
app.post('/api/auth/login', async (req, res) => {
    const { role, usn, password, department, code } = req.body;

    if (role === 'student') {
        if (!usn || !password) return res.status(400).json({ error: 'USN and Password are required.' });

        db.get('SELECT * FROM students WHERE usn = ?', [usn], async (err, student) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!student) return res.status(401).json({ error: 'Invalid USN or Password.' });

            // Check if password matches (handling both seeded plain text and bcrypt hashes)
            const passwordMatch = student.password.startsWith('$2b$') 
                ? await bcrypt.compare(password, student.password)
                : password === student.password;

            if (!passwordMatch) return res.status(401).json({ error: 'Invalid USN or Password.' });

            // Return safe user object (without password)
            const { password: _, ...safeStudent } = student;
            res.json({ message: 'Login successful', role: 'student', user: safeStudent });
        });
    } else if (role === 'company') {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'Email and Password are required.' });

        db.get('SELECT * FROM companies WHERE official_email = ?', [email], async (err, company) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!company) return res.status(401).json({ error: 'Invalid Email or Password.' });

            const passwordMatch = await bcrypt.compare(password, company.password);
            if (!passwordMatch) return res.status(401).json({ error: 'Invalid Email or Password.' });

            const { password: _, ...safeCompany } = company;
            res.json({ message: 'Login successful', role: 'company', user: safeCompany });
        });
    } else {
        res.status(400).json({ error: 'Invalid role specified.' });
    }
});

// Register Company
app.post('/api/auth/register-company', async (req, res) => {
    const { companyName, email, password } = req.body;
    
    if (!companyName || !email || !password) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // Official email validation (block common personal domains)
    const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com', 'live.com', 'msn.com'];
    const emailDomain = email.split('@')[1];
    
    if (!emailDomain || personalDomains.includes(emailDomain.toLowerCase())) {
        return res.status(400).json({ error: 'Please use an official company email address. Personal emails are not allowed.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        db.run(
            'INSERT INTO companies (company_name, official_email, password) VALUES (?, ?, ?)',
            [companyName, email, hashedPassword],
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ error: 'Official email already exists.' });
                    }
                    return res.status(500).json({ error: err.message });
                }
                
                const companyId = this.lastID;
                res.status(201).json({ message: 'Company registered successfully', companyId });
            }
        );
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// --- Job Application Endpoints ---

app.get('/api/companies', (req, res) => {
    db.all('SELECT id, company_name FROM companies ORDER BY company_name', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ companies: rows });
    });
});

app.get('/api/companies/subscriptions/:studentId', (req, res) => {
    db.all('SELECT company_id FROM company_subscriptions WHERE student_id = ?', [req.params.studentId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ subscriptions: rows.map(r => r.company_id) });
    });
});

app.post('/api/companies/subscribe', (req, res) => {
    const { student_id, company_id } = req.body;
    if (!student_id || !company_id) return res.status(400).json({ error: 'Missing parameters' });
    
    db.run('INSERT INTO company_subscriptions (student_id, company_id) VALUES (?, ?)', [student_id, company_id], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE')) return res.json({ message: 'Already subscribed' });
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Subscribed successfully' });
    });
});

app.delete('/api/companies/subscribe', (req, res) => {
    const { student_id, company_id } = req.body;
    if (!student_id || !company_id) return res.status(400).json({ error: 'Missing parameters' });
    
    db.run('DELETE FROM company_subscriptions WHERE student_id = ? AND company_id = ?', [student_id, company_id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Unsubscribed successfully' });
    });
});

app.get('/api/jobs', (req, res) => {
    db.all('SELECT id, company_name FROM companies ORDER BY created_at DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const jobs = rows.map(company => ({
            id: company.id, 
            company_id: company.id,
            company_name: company.company_name,
            title: 'Graduate Technical Role',
            location: 'Remote / Hybrid',
            description: `Join ${company.company_name} and accelerate your career. We are actively hiring talented individuals from the DayZer0 platform. Bring your skills and innovate with us.`,
            requirements: 'Algorithms, Data Structures, Problem Solving, Web Technologies'
        }));
        
        res.json({ jobs });
    });
});

app.post('/api/jobs/apply', (req, res) => {
    const { student_id, company_id } = req.body;
    
    if (!student_id || !company_id) {
        return res.status(400).json({ error: 'Student ID and Company ID are required.' });
    }

    // Check eligibility: readiness score must be at least 70%
    db.get('SELECT * FROM student_metrics WHERE student_id = ?', [student_id], (err, metric) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!metric) return res.status(404).json({ error: 'Student metrics not found.' });

        // Calculate accuracy and readiness mirroring the frontend app logic
        const totalAttempts = metric.tasks_completed + metric.tasks_failed;
        const accuracy = totalAttempts === 0 ? 0 : Math.round((metric.tasks_completed / totalAttempts) * 100);
        
        let score = (accuracy * 0.4) + (metric.tasks_completed * 2);
        if (score > 100) score = 100;
        
        if (score < 70) {
            return res.status(403).json({ error: 'Not eligible. You need a readiness score of at least 70% to apply to companies.' });
        }

        // Check if already applied
        db.get('SELECT * FROM job_applications WHERE student_id = ? AND company_id = ?', [student_id, company_id], (err, existing) => {
            if (err) return res.status(500).json({ error: err.message });
            if (existing) return res.status(400).json({ error: 'You have already applied to this company.' });

            // Insert application
            db.run('INSERT INTO job_applications (student_id, company_id) VALUES (?, ?)', [student_id, company_id], function(err) {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json({ message: 'Successfully applied!' });
            });
        });
    });
});

// --- Profile Endpoints ---

// Upload Avatar
app.post('/api/profile/upload-avatar', imageUpload.single('avatar'), (req, res) => {
    const { student_id } = req.body;
    
    if (!req.file) {
        return res.status(400).json({ error: 'Image file is required.' });
    }
    
    if (!student_id) {
        return res.status(400).json({ error: 'Student ID is required.' });
    }

    const avatarPath = '/uploads/' + req.file.filename;

    db.run(
        'UPDATE students SET avatar_url = ? WHERE id = ?',
        [avatarPath, student_id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Avatar updated successfully', avatar_url: avatarPath });
        }
    );
});

// Remove profile picture
app.delete('/api/profile/avatar', (req, res) => {
    const { student_id } = req.body;
    if (!student_id) return res.status(400).json({ error: 'Student ID is required.' });

    db.run('UPDATE students SET avatar_url = NULL WHERE id = ?', [student_id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Avatar removed successfully' });
    });
});

// Edit Profile Details (USN and Department)
app.put('/api/profile/details', (req, res) => {
    const { student_id, currentPassword, newUsn, newDept } = req.body;
    
    if (!student_id || !currentPassword || !newUsn || !newDept) {
        return res.status(400).json({ error: 'Missing required fields.' });
    }

    // Verify current password
    db.get('SELECT password FROM students WHERE id = ?', [student_id], async (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Student not found.' });

        // Compare password (handling both seeded plain text and bcrypt hashes)
        let isMatch = false;
        if (row.password.startsWith('$2b$')) {
            isMatch = await bcrypt.compare(currentPassword, row.password);
        } else {
            isMatch = (row.password === currentPassword);
        }

        if (!isMatch) {
            return res.status(401).json({ error: 'Incorrect current password.' });
        }

        // Check uniqueness and update
        db.run('UPDATE students SET usn = ?, department = ? WHERE id = ?', [newUsn, newDept, student_id], function(updateErr) {
            if (updateErr) {
                if (updateErr.message.includes('UNIQUE')) {
                    return res.status(409).json({ error: 'This USN is already taken by another student.' });
                }
                return res.status(500).json({ error: updateErr.message });
            }
            res.json({ message: 'Profile updated successfully', usn: newUsn, department: newDept });
        });
    });
});

// --- Data Endpoints ---

// Get Student Dashboard Data
app.get('/api/dashboard/student/:id', (req, res) => {
    const studentId = req.params.id;
    
    db.get(`
        SELECT s.id, s.name, s.usn, s.department, m.courses_completed, m.tasks_completed, 
               m.tasks_failed, m.time_taken_hrs, m.bounties_completed, m.accuracy_percentage
        FROM students s
        LEFT JOIN student_metrics m ON s.id = m.student_id
        WHERE s.id = ?
    `, [studentId], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Student not found.' });
        
        // Mocking some extra arrays for the response to keep it simple for now
        row.courses = ['Web3 Basics', 'Data Science 101'];
        row.domains = { 'Cybersecurity': 1, 'Frontend': 2 };
        
        res.json({ student: row });
    });
});

// Get Admin Dashboard Data (All students in their department)
app.get('/api/dashboard/admin/:dept', (req, res) => {
    const dept = req.params.dept;
    
    // In a real app, you might want to fetch all students if they are a superadmin, 
    // but here we filter by department. For demo purposes, we'll return all students.
    db.all(`
        SELECT s.id, s.name, s.usn, s.department, m.tasks_completed, m.tasks_failed, m.time_taken_hrs, m.bounties_completed
        FROM students s
        LEFT JOIN student_metrics m ON s.id = m.student_id
    `, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ students: rows });
    });
});

// --- Innovation Endpoints ---

// Submit a new idea
app.post('/api/innovation/pitch', upload.single('pdfFile'), (req, res) => {
    const { student_id, student_name, title, description, email } = req.body;
    
    if (!req.file) {
        return res.status(400).json({ error: 'PDF file is required.' });
    }
    
    if (!student_id || !title || !description || !email) {
        return res.status(400).json({ error: 'All text fields are required.' });
    }

    const pdfPath = '/uploads/' + req.file.filename;

    db.run(
        'INSERT INTO innovative_ideas (student_id, student_name, title, description, email, pdf_path) VALUES (?, ?, ?, ?, ?, ?)',
        [student_id, student_name || 'Anonymous', title, description, email, pdfPath],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Idea pitched successfully!', id: this.lastID });
        }
    );
});

// Get all ideas
app.get('/api/innovation/ideas', (req, res) => {
    db.all('SELECT * FROM innovative_ideas ORDER BY created_at DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ ideas: rows });
    });
});

// --- Notifications Endpoints ---

// Send a notification
app.post('/api/notifications/contact', (req, res) => {
    const { recipient_id, sender_id, sender_name, idea_title, message } = req.body;
    
    if (!recipient_id || !sender_id || !idea_title || !message) {
        return res.status(400).json({ error: 'Missing required notification fields.' });
    }

    db.run(
        'INSERT INTO notifications (recipient_id, sender_id, sender_name, idea_title, message) VALUES (?, ?, ?, ?, ?)',
        [recipient_id, sender_id, sender_name || 'Anonymous', idea_title, message],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Notification sent successfully!', id: this.lastID });
        }
    );
});

// Get notifications for a user
app.get('/api/notifications/:userId', (req, res) => {
    const userId = req.params.userId;
    db.all('SELECT * FROM notifications WHERE recipient_id = ? ORDER BY created_at DESC', [userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ notifications: rows });
    });
});

// Mark notification as read
app.post('/api/notifications/mark-read/:id', (req, res) => {
    const notifId = req.params.id;
    db.run('UPDATE notifications SET is_read = 1 WHERE id = ?', [notifId], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Marked as read' });
    });
});

// Fallback for single-page app routing
app.get('*', (req, res) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        return res.status(404).json({ error: 'Not found' });
    }
    res.sendFile(path.join(__dirname, '../index.html'));
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});
