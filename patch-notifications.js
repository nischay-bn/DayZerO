const fs = require('fs');
let code = fs.readFileSync('js/app.js', 'utf8');

const newMethods = `
    toggleNotifications: function(event) {
        event.preventDefault();
        const menu = document.getElementById('notifications-menu');
        if (menu.style.display === 'none' || !menu.style.display) {
            menu.style.display = 'block';
            // Mark all as read conceptually, but let's just clear badge
            document.getElementById('notif-badge').style.display = 'none';
        } else {
            menu.style.display = 'none';
        }
    },

    loadNotifications: async function() {
        if (!this.currentUser || !this.currentUser.id) return;
        
        const API_BASE = '/api';
        try {
            const response = await fetch(\`\${API_BASE}/notifications/\${this.currentUser.id}\`);
            if (response.ok) {
                const data = await response.json();
                const list = document.getElementById('notifications-list');
                const badge = document.getElementById('notif-badge');
                
                if (data.notifications.length === 0) {
                    list.innerHTML = '<p class="text-muted" style="text-align: center; font-size: 0.85rem;">No notifications</p>';
                    return;
                }

                let unreadCount = 0;
                let html = '';
                data.notifications.forEach(n => {
                    if (!n.is_read) unreadCount++;
                    html += \`
                        <div style="padding: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); \${n.is_read ? 'opacity: 0.7;' : 'background: rgba(99, 102, 241, 0.1);'}">
                            <div style="font-size: 0.85rem; margin-bottom: 0.25rem;">\${n.message}</div>
                            <div style="font-size: 0.7rem; color: var(--text-muted);">\${new Date(n.created_at).toLocaleString()}</div>
                            \${!n.is_read ? \`<button onclick="app.markNotificationRead(\${n.id})" style="background: none; border: none; color: var(--accent); font-size: 0.75rem; cursor: pointer; margin-top: 0.25rem;">Mark as read</button>\` : ''}
                        </div>
                    \`;
                });
                
                list.innerHTML = html;
                
                if (unreadCount > 0) {
                    badge.style.display = 'block';
                } else {
                    badge.style.display = 'none';
                }
            }
        } catch (err) {
            console.error('Failed to load notifications', err);
        }
    },

    markNotificationRead: async function(notifId) {
        const API_BASE = '/api';
        try {
            await fetch(\`\${API_BASE}/notifications/mark-read/\${notifId}\`, { method: 'POST' });
            this.loadNotifications(); // Reload list
        } catch (err) {
            console.error('Failed to mark read', err);
        }
    },

    contactIdeaOwner: async function(recipientId, ideaTitle) {
        if (!this.currentUser || !this.currentUser.id) {
            alert("You must be logged in to contact users.");
            return;
        }

        if (this.currentUser.id === recipientId) {
            alert("This is your own idea!");
            return;
        }

        const msg = prompt("Enter a short message to send to the owner:", \`Hi, I'm interested in your idea '\${ideaTitle}'!\`);
        if (!msg) return;

        const API_BASE = '/api';
        try {
            const response = await fetch(\`\${API_BASE}/notifications/contact\`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    recipient_id: recipientId,
                    sender_id: this.currentUser.id,
                    sender_name: this.currentUser.name,
                    idea_title: ideaTitle,
                    message: msg
                })
            });

            if (response.ok) {
                alert("Notification sent successfully!");
            } else {
                const errData = await response.json();
                alert("Error: " + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert("Error sending notification: " + err.message);
        }
    },

`;

code = code.replace('    submitPitch: async function(event) {', newMethods + '    submitPitch: async function(event) {');

// Replace contact button logic in loadInnovationData
code = code.replace(
    /<div style="margin-top: 1rem; border-top: 1px solid rgba\(255,255,255,0\.1\); padding-top: 1rem; font-size: 0\.9rem;">[\s\S]*?<\/div>/g,
    ''
);

// We need to inject the contact button next to the view pitch document button
code = code.replace(
    /<a href="http:\/\/\$\{window\.location\.hostname\}:3000\$\{idea\.pdf_path\}" target="_blank" class="btn btn-outline" style="padding: 0\.25rem 0\.75rem; font-size: 0\.85rem;"><i class="ri-file-pdf-line"><\/i> View Pitch Document<\/a>/g,
    `<a href="http://\${window.location.hostname}:3000\${idea.pdf_path}" target="_blank" class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;"><i class="ri-file-pdf-line"></i> View Pitch Document</a>
                                <button onclick="app.contactIdeaOwner(\${idea.student_id}, '\${idea.title.replace(/'/g, "\\'")}')" class="btn btn-primary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem; margin-left: 0.5rem;"><i class="ri-message-2-line"></i> Contact User</button>`
);

// Call loadNotifications periodically or on navigate. We will patch navigate.
if (code.includes("contentDiv.innerHTML = this.views.home();")) { // Assuming home logic somewhere, let's patch login success
    // Actually, patching navigate is safest
}
code = code.replace(
    /this\.loginFormState = null;\s*this\.navigate\('home'\);/,
    `this.loginFormState = null;\n        this.navigate('home');\n        this.loadNotifications();\n        setInterval(() => this.loadNotifications(), 15000); // Check every 15s`
);


fs.writeFileSync('js/app.js', code);
console.log("Successfully patched app.js for notifications.");
