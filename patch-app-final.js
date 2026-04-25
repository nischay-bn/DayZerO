const fs = require('fs');
let code = fs.readFileSync('js/app.js', 'utf8');

const inject = `
    submitPitch: async function(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        formData.append('student_id', this.currentUser.id);
        formData.append('student_name', this.currentUser.name);

        const API_BASE = '/api';

        try {
            const response = await fetch(\`\${API_BASE}/innovation/pitch\`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Idea pitched successfully!');
                document.getElementById('pitch-modal').style.display = 'none';
                form.reset();
                this.loadInnovationData();
            } else {
                const errData = await response.json();
                alert('Error: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    loadInnovationData: async function() {
        const API_BASE = '/api';
        try {
            const response = await fetch(\`\${API_BASE}/innovation/ideas\`);
            if (response.ok) {
                const data = await response.json();
                const container = document.getElementById('ideas-container');
                if (!container) return;

                if (data.ideas.length === 0) {
                    container.innerHTML = '<h2 class="section-title">Student Startup Ideas</h2><p class="text-muted">No ideas pitched yet. Be the first!</p>';
                    return;
                }

                let html = '<h2 class="section-title">Student Startup Ideas</h2>';
                data.ideas.forEach(idea => {
                    html += \`
                        <div class="glass-card mb-4" style="margin-bottom: 1rem;">
                            <div class="flex justify-between items-center mb-4">
                                <div class="flex items-center gap-2">
                                    <img src="https://ui-avatars.com/api/?name=\${encodeURIComponent(idea.student_name)}" style="width:40px; border-radius:50%;">
                                    <div>
                                        <h4 style="margin:0;">\${idea.title}</h4>
                                        <small class="text-muted">By \${idea.student_name} • \${new Date(idea.created_at).toLocaleDateString()}</small>
                                    </div>
                                </div>
                                <span class="tag">Idea</span>
                            </div>
                            <p class="text-muted" style="white-space: pre-wrap;">\${idea.description}</p>
                            <div style="margin-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem; font-size: 0.9rem;">
                                <strong>Contact:</strong> <a href="mailto:\${idea.email}" style="color: var(--accent);">\${idea.email}</a>
                            </div>
                            <div class="flex gap-2" style="margin-top: 1rem;">
                                <a href="http://\${window.location.hostname}:3000\${idea.pdf_path}" target="_blank" class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;"><i class="ri-file-pdf-line"></i> View Pitch Document</a>
                            </div>
                        </div>
                    \`;
                });
                container.innerHTML = html;
            }
        } catch (err) {
            console.error('Failed to load ideas', err);
        }
    },

`;

code = code.replace('    logout: function () {', inject + '    logout: function () {');

// Update Pitch an Idea button to use the modal
code = code.replace(
    /<button class="btn btn-primary" style="margin-top: 1\.5rem;" onclick="app\.showPitchForm\(\)"><i class="ri-lightbulb-flash-line"><\/i> Pitch an Idea<\/button>/,
    `<button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="document.getElementById('pitch-modal').style.display='flex'"><i class="ri-lightbulb-flash-line"></i> Pitch an Idea</button>`
);

// If the user's IDE hasn't overwritten the navigate, ensure loadInnovationData is there
if (code.includes("contentDiv.innerHTML = this.views.innovation();") && !code.includes("this.loadInnovationData();")) {
    code = code.replace(
        "contentDiv.innerHTML = this.views.innovation();",
        "contentDiv.innerHTML = this.views.innovation();\n                this.loadInnovationData();"
    );
}

fs.writeFileSync('js/app.js', code);
console.log('Successfully applied patch to app.js');
