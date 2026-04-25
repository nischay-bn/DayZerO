const fs = require('fs');
let code = fs.readFileSync('js/app.js', 'utf8');

// 1. Add localStorage to login success
code = code.replace(
    /document\.getElementById\('profile-name'\)\.innerText = displayName;\s*this\.loginFormState = null;/,
    `document.getElementById('profile-name').innerText = displayName;\n\n        localStorage.setItem('dayzer0_role', this.currentRole);\n        localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));\n\n        this.loginFormState = null;`
);

// 2. Add localStorage to logout
code = code.replace(
    /logout: function \(\) \{\s*this\.currentRole = null;\s*this\.currentUser = null;\s*this\.navigate\('login'\);/g,
    `logout: function () {\n        this.currentRole = null;\n        this.currentUser = null;\n        localStorage.removeItem('dayzer0_role');\n        localStorage.removeItem('dayzer0_user');\n        this.navigate('login');`
);

// 3. Update initialization at the end of the file
const initReplacement = `// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    const savedRole = localStorage.getItem('dayzer0_role');
    const savedUser = localStorage.getItem('dayzer0_user');
    
    if (savedRole && savedUser) {
        app.currentRole = savedRole;
        app.currentUser = JSON.parse(savedUser);
        
        // Restore UI state
        document.getElementById('current-role-badge').innerText = app.currentRole.charAt(0).toUpperCase() + app.currentRole.slice(1);
        document.getElementById('profile-role').innerText = app.currentRole === 'student' ? 'Student Account' : 'Administrator';
        const displayName = app.currentRole === 'student' ? app.currentUser.name : 'Admin ' + app.currentUser.department;
        const avatarUrl = app.currentRole === 'student'
            ? \`https://ui-avatars.com/api/?name=\${encodeURIComponent(app.currentUser.name)}&background=27272a&color=fff\`
            : \`https://ui-avatars.com/api/?name=\${encodeURIComponent(app.currentUser.department)}&background=3f3f46&color=fff\`;
        document.getElementById('profile-img').src = avatarUrl;
        document.getElementById('profile-name').innerText = displayName;
        
        app.navigate('home');
        if (app.loadNotifications) {
            app.loadNotifications();
            setInterval(() => app.loadNotifications(), 15000);
        }
    } else {
        app.navigate('login');
    }
});`;

code = code.replace(/\/\/ Initialize App\s*document\.addEventListener\('DOMContentLoaded', \(\) => \{\s*app\.navigate\('login'\);\s*\}\);[\s\S]*/, initReplacement);

fs.writeFileSync('js/app.js', code);
console.log('Successfully patched app.js for session persistence.');
