const fs = require('fs');
let code = fs.readFileSync('js/app.js', 'utf8');
const s1 = code.indexOf('    submitLogin: async function');
const e1 = code.indexOf('    logout: function');
const s2 = code.indexOf('        login: function ()');
const e2 = code.indexOf('        studentHome: function ()');

const replace1 = `    submitLogin: async function (event, role) {
        event.preventDefault();
        
        const API_BASE = '/api';
        
        if (role === 'student-register') {
            const name = document.getElementById('reg-name').value;
            const usn = document.getElementById('reg-usn').value;
            const dept = document.getElementById('reg-dept').value;
            const password = document.getElementById('reg-password').value;

            if (!/^[A-Za-z ]+$/.test(name)) { alert('Name must be strictly alphabets only.'); return; }
            if (!/^[A-Za-z0-9]+$/.test(usn)) { alert('USN must be alphanumeric.'); return; }
            if (!dept) { alert('Please select a department.'); return; }
            
            const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#\\$%\\^&\\*]).{8,}$/;
            if (!pwdRegex.test(password)) {
                alert('Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and special symbols.');
                return;
            }

            const commonWords = ['password', 'admin', 'qwerty', '12345678'];
            if (commonWords.some(w => password.toLowerCase().includes(w))) {
                alert('Password contains common words. Please use a stronger password.');
                return;
            }

            try {
                 const response = await fetch(\`\${API_BASE}/auth/register\`, {
                     method: 'POST',
                     headers: { 'Content-Type': 'application/json' },
                     body: JSON.stringify({ name, usn, department: dept, password })
                 });
                 
                 if (response.ok) {
                     alert('Registration successful! Please login.');
                     app.showLoginForm('student-login');
                     return;
                 } else {
                     const errData = await response.json();
                     alert('Registration Error: ' + errData.error);
                     return;
                 }
            } catch (err) {
                console.error(err);
                alert('Error connecting to backend: ' + err.message);
                return;
            }
        } else if (role === 'student-login') {
            const usn = document.getElementById('login-usn').value;
            const password = document.getElementById('login-password').value;

            try {
                const response = await fetch(\`\${API_BASE}/auth/login\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ role: 'student', usn, password })
                });

                if (!response.ok) {
                     const errData = await response.json();
                     alert('Login Error: ' + errData.error);
                     return;
                }

                const data = await response.json();
                this.currentRole = 'student';
                this.currentUser = data.user;
                
                const metricsRes = await fetch(\`\${API_BASE}/dashboard/student/\${this.currentUser.id}\`);
                if (metricsRes.ok) {
                    const metricsData = await metricsRes.json();
                    this.studentMetrics = {
                        coursesCompleted: metricsData.student.courses_completed,
                        timeTaken: metricsData.student.time_taken_hrs + ' hrs',
                        accuracy: metricsData.student.accuracy_percentage + '%',
                        learningSpeed: 'Normal'
                    };
                }
            } catch (err) {
                console.error(err);
                alert('Error connecting to backend: ' + err.message);
                return;
            }
        } else if (role === 'admin') {
            const dept = document.getElementById('login-dept').value;
            const code = document.getElementById('login-code').value;

            if (!dept) { alert('Please select a department.'); return; }

            try {
                const response = await fetch(\`\${API_BASE}/auth/login\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ role: 'admin', department: dept, code })
                });

                if (!response.ok) {
                    const errData = await response.json();
                    alert('Error: ' + errData.error);
                    return;
                }

                const data = await response.json();
                this.currentRole = role;
                this.currentUser = { code: code, department: dept };

                const adminRes = await fetch(\`\${API_BASE}/dashboard/admin/\${encodeURIComponent(dept)}\`);
                if (adminRes.ok) {
                    const adminData = await adminRes.json();
                    this.studentsData = adminData.students.filter(s => s.department === dept).map(s => ({
                        id: s.id.toString(),
                        name: s.name,
                        usn: s.usn,
                        department: s.department,
                        tasksCompleted: s.tasks_completed,
                        tasksFailed: s.tasks_failed,
                        timeTakenHrs: s.time_taken_hrs,
                        bountiesCompleted: s.bounties_completed,
                        courses: ['Placeholder Course'],
                        domains: { 'General': 1 }
                    }));
                }
            } catch (err) {
                console.error(err);
                alert('Error connecting to backend: ' + err.message);
                return;
            }
        }

        document.getElementById('current-role-badge').innerText = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);
        document.getElementById('profile-role').innerText = this.currentRole === 'student' ? 'Student Account' : 'Administrator';

        const displayName = this.currentRole === 'student' ? this.currentUser.name : 'Admin ' + this.currentUser.department;
        const avatarUrl = this.currentRole === 'student'
            ? \`https://ui-avatars.com/api/?name=\${encodeURIComponent(this.currentUser.name)}&background=27272a&color=fff\`
            : \`https://ui-avatars.com/api/?name=\${encodeURIComponent(this.currentUser.department)}&background=3f3f46&color=fff\`;

        document.getElementById('profile-img').src = avatarUrl;
        document.getElementById('profile-name').innerText = displayName;

        this.loginFormState = null;
        this.navigate('home');
    },
`;

const replace2 = `        login: function () {
            let formContent = '';

            if (app.loginFormState === 'student-register') {
                formContent = \`
                    <p class="text-muted" style="margin-bottom: 2rem;">Create Student Account</p>
                    <form onsubmit="app.submitLogin(event, 'student-register')" style="width: 100%;">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" id="reg-name" class="form-input" required placeholder="John Doe" pattern="[A-Za-z ]+" title="Name must contain only alphabets" oninput="this.value = this.value.replace(/[^A-Za-z ]/g, '')">
                        </div>
                        <div class="form-group">
                            <label>USN (University Seat Number)</label>
                            <input type="text" id="reg-usn" class="form-input" required placeholder="1XX21CS001" pattern="[A-Za-z0-9]+" title="USN must be alphanumeric" oninput="this.value = this.value.replace(/[^A-Za-z0-9]/g, '')">
                        </div>
                        <div class="form-group">
                            <label>Department</label>
                            <select id="reg-dept" class="form-input" required style="width: 100%; cursor: pointer;">
                                <option value="" disabled selected>Select Department</option>
                                <option value="Computer Science" style="background: #18181b;">Computer Science</option>
                                <option value="Information Science" style="background: #18181b;">Information Science</option>
                                <option value="Mechanical" style="background: #18181b;">Mechanical</option>
                                <option value="Civil" style="background: #18181b;">Civil</option>
                                <option value="Electronics" style="background: #18181b;">Electronics</option>
                                <option value="Cybersecurity" style="background: #18181b;">Cybersecurity</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="reg-password" class="form-input" required placeholder="Enter secure password">
                            <div class="password-rules" style="font-size: 0.75rem; color: var(--text-muted); text-align: left; margin-top: 0.75rem; background: rgba(0,0,0,0.2); padding: 0.75rem; border-radius: 0.25rem;">
                                <strong style="color: var(--text);">Password Rules:</strong>
                                <ul style="margin: 0.25rem 0 0 1rem; padding: 0;">
                                    <li style="margin-bottom: 0.25rem;"><strong>Mix characters:</strong> Uppercase, lowercase, numbers, & symbols</li>
                                    <li style="margin-bottom: 0.25rem;"><strong>Keep it long:</strong> At least 8 characters</li>
                                    <li style="margin-bottom: 0.25rem;"><strong>Avoid common words:</strong> No "password", "admin", etc.</li>
                                    <li style="margin-bottom: 0.25rem;"><strong>No personal info:</strong> Avoid names, birthdays</li>
                                    <li style="margin-bottom: 0.25rem;"><strong>Be unique:</strong> Don't reuse passwords</li>
                                </ul>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;">Register</button>
                        <button type="button" class="btn btn-outline" onclick="app.showLoginForm(null)" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Back</button>
                    </form>
                \`;
            } else if (app.loginFormState === 'student-login') {
                formContent = \`
                    <p class="text-muted" style="margin-bottom: 2rem;">Student Login</p>
                    <form onsubmit="app.submitLogin(event, 'student-login')" style="width: 100%;">
                        <div class="form-group">
                            <label>USN (University Seat Number)</label>
                            <input type="text" id="login-usn" class="form-input" required placeholder="1XX21CS001" pattern="[A-Za-z0-9]+" title="USN must be alphanumeric" oninput="this.value = this.value.replace(/[^A-Za-z0-9]/g, '')">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="login-password" class="form-input" required placeholder="Enter secure password">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;">Login</button>
                        <button type="button" class="btn btn-outline" onclick="app.showLoginForm(null)" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Back</button>
                    </form>
                \`;
            } else if (app.loginFormState === 'admin') {
                formContent = \`
                    <p class="text-muted" style="margin-bottom: 2rem;">Administrator Login</p>
                    <form onsubmit="app.submitLogin(event, 'admin')" style="width: 100%;">
                        <div class="form-group">
                            <label>Department Handling</label>
                            <select id="login-dept" class="form-input" required style="width: 100%; cursor: pointer;">
                                <option value="" disabled selected>Select Department</option>
                                <option value="Computer Science" style="background: #18181b;">Computer Science</option>
                                <option value="Information Science" style="background: #18181b;">Information Science</option>
                                <option value="Mechanical" style="background: #18181b;">Mechanical</option>
                                <option value="Civil" style="background: #18181b;">Civil</option>
                                <option value="Electronics" style="background: #18181b;">Electronics</option>
                                <option value="Cybersecurity" style="background: #18181b;">Cybersecurity</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Unique Access Code</label>
                            <input type="password" id="login-code" class="form-input" required placeholder="Enter unique code">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;">Login</button>
                        <button type="button" class="btn btn-outline" onclick="app.showLoginForm(null)" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Back</button>
                    </form>
                \`;
            } else {
                formContent = \`
                    <p class="text-muted" style="margin-bottom: 2rem;">Sign in to your account</p>
                    <div class="flex-col gap-4" style="width: 100%;">
                        <button class="btn btn-primary" onclick="app.showLoginForm('student-login')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-user-smile-line" style="margin-right: 0.5rem;"></i> Login as Student
                        </button>
                        <button class="btn btn-outline" onclick="app.showLoginForm('student-register')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-user-add-line" style="margin-right: 0.5rem;"></i> Create Student Account
                        </button>
                        <button class="btn btn-outline" onclick="app.showLoginForm('admin')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-admin-line" style="margin-right: 0.5rem;"></i> Login as Admin
                        </button>
                    </div>
                \`;
            }

            return \`
                <div class="page-container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
                    <div class="glass-card" style="width: 100%; max-width: 400px; text-align: center; padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center;">
                        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem;">Day<span class="text-accent">Zer0</span></h1>
                        \${formContent}
                    </div>
                </div>
            \`;
        },
`;

code = code.substring(0, s1) + replace1 + code.substring(e1, s2) + replace2 + code.substring(e2);
fs.writeFileSync('js/app.js', code);
