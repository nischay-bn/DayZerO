const fs = require('fs');

let code = fs.readFileSync('js/app.js', 'utf8');

// 1. Add methods to app object (after logout: function)
const methodsToAdd = `
    showPitchForm: function() {
        document.getElementById('app-content').innerHTML = this.views.pitchForm();
        window.scrollTo(0, 0);
    },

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
                body: formData // DO NOT set Content-Type, browser sets it for FormData
            });

            if (response.ok) {
                alert("Idea pitched successfully!");
                this.navigate('innovation');
            } else {
                const errData = await response.json();
                alert("Error: " + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert("Error connecting to backend: " + err.message);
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

code = code.replace(/logout: function \(\) \{[\s\S]*?this\.navigate\('login'\);\n    \},/, match => match + '\n' + methodsToAdd);


// 2. Patch navigate to call loadInnovationData
code = code.replace(/contentDiv\.innerHTML = this\.views\.innovation\(\);\s*\} else if \(path === 'events'\)/, 
`contentDiv.innerHTML = this.views.innovation();
                this.loadInnovationData();
            } else if (path === 'events')`);

// 3. Add pitchForm view and update innovation view
const newInnovationView = `        pitchForm: function() {
            return \`
                <div class="page-container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
                    <div class="glass-card" style="width: 100%; max-width: 600px; padding: 3rem 2rem;">
                        <h2 style="font-size: 2rem; margin-bottom: 0.5rem; text-align: center;">Pitch an Idea</h2>
                        <p class="text-muted" style="margin-bottom: 2rem; text-align: center;">Submit your innovative project idea details.</p>
                        
                        <form onsubmit="app.submitPitch(event)" style="width: 100%;">
                            <div class="form-group">
                                <label>Project Title</label>
                                <input type="text" name="title" class="form-input" required placeholder="e.g. EcoTrack AI">
                            </div>
                            <div class="form-group">
                                <label>Description (Technical & Non-technical details)</label>
                                <textarea name="description" class="form-input" required placeholder="Describe your idea, tech stack, and what you are looking for..." style="min-height: 120px; resize: vertical;"></textarea>
                            </div>
                            <div class="form-group">
                                <label>Contact Email</label>
                                <input type="email" name="email" class="form-input" required placeholder="your.email@example.com">
                            </div>
                            <div class="form-group">
                                <label>Pitch Document (PDF only)</label>
                                <input type="file" name="pdfFile" accept="application/pdf" class="form-input" required style="padding: 0.75rem;">
                                <small class="text-muted" style="display: block; margin-top: 0.5rem;">Upload a detailed PDF containing architecture, business model, etc.</small>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;"><i class="ri-upload-cloud-2-line"></i> Submit Pitch</button>
                            <button type="button" class="btn btn-outline" onclick="app.navigate('innovation')" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Cancel</button>
                        </form>
                    </div>
                </div>
            \`;
        },

        innovation: function () {
            const isAdmin = app.currentRole === 'admin';
            
            const pitchBtnHtml = isAdmin 
                ? '' 
                : \`<button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="app.showPitchForm()"><i class="ri-lightbulb-flash-line"></i> Pitch an Idea</button>\`;

            return \`
                <div class="page-container">
                    <div class="hero-banner">
                        <div class="hero-content">
                            <h1>Innovation Hub</h1>
                            <p class="text-muted" style="font-size: 1.1rem;">A community to share startup ideas, find co-founders, and showcase college projects to top tech companies.</p>
                            \${pitchBtnHtml}
                        </div>
                    </div>

                    <div class="content-grid">
                        <div id="ideas-container">
                            <h2 class="section-title">Student Startup Ideas</h2>
                            <p class="text-muted">Loading ideas...</p>
                        </div>

                        <div>
                            <h2 class="section-title text-success"><i class="ri-medal-line"></i> College Showcase</h2>
                            <div class="glass-card flex-col gap-4">
                                <p class="text-sm text-muted">In-house projects built by students, endorsed by the college to attract recruiters.</p>
                                
                                <div class="list-item">
                                    <div class="list-info">
                                        <h4>Smart Campus Navigation</h4>
                                        <p>An AR navigation app for new students.</p>
                                    </div>
                                    <button class="btn btn-outline btn-sm">View Demo</button>
                                </div>
                                
                                <div class="list-item">
                                    <div class="list-info">
                                        <h4>Automated Attendance</h4>
                                        <p>Facial recognition using edge computing.</p>
                                    </div>
                                    <button class="btn btn-outline btn-sm">View Repo</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            \`;
        },`;

// Replace existing innovation function
const innovationStart = code.indexOf('        innovation: function () {');
const innovationEnd = code.indexOf('        events: function () {');

if (innovationStart !== -1 && innovationEnd !== -1) {
    code = code.substring(0, innovationStart) + newInnovationView + '\n\n' + code.substring(innovationEnd);
} else {
    console.error("Could not find innovation view block!");
}

fs.writeFileSync('js/app.js', code);
console.log("Successfully patched app.js");
