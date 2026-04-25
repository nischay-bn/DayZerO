import json
import re

departments = {
    'Computer Science': [
        {'id': 'cs_1', 'title': 'Frontend Developer', 'icon': 'ri-layout-masonry-line', 'desc': 'Specialists in user interfaces, HTML, CSS, React, and Vue.'},
        {'id': 'cs_2', 'title': 'Backend Developer', 'icon': 'ri-server-line', 'desc': 'Experts in server logic, APIs, Node.js, Python, and Databases.'},
        {'id': 'cs_3', 'title': 'Full Stack Engineer', 'icon': 'ri-code-s-slash-line', 'desc': 'Masters of both frontend and backend development.'},
        {'id': 'cs_4', 'title': 'Cloud Architect', 'icon': 'ri-cloud-line', 'desc': 'Design and manage scalable cloud infrastructure on AWS/GCP.'},
        {'id': 'cs_5', 'title': 'DevOps Engineer', 'icon': 'ri-rocket-line', 'desc': 'Streamline deployment pipelines with Docker, K8s, and CI/CD.'},
        {'id': 'cs_6', 'title': 'Mobile App Developer', 'icon': 'ri-smartphone-line', 'desc': 'Build native and cross-platform mobile apps for iOS & Android.'}
    ],
    'Information Science': [
        {'id': 'is_1', 'title': 'Data Analyst', 'icon': 'ri-bar-chart-line', 'desc': 'Analyze complex data sets to provide actionable business insights.'},
        {'id': 'is_2', 'title': 'Data Scientist', 'icon': 'ri-line-chart-line', 'desc': 'Build predictive models and dive deep into big data.'},
        {'id': 'is_3', 'title': 'Machine Learning Engineer', 'icon': 'ri-robot-line', 'desc': 'Design AI models and deploy them to production.'},
        {'id': 'is_4', 'title': 'Database Administrator', 'icon': 'ri-database-2-line', 'desc': 'Ensure database performance, security, and availability.'},
        {'id': 'is_5', 'title': 'BI Developer', 'icon': 'ri-dashboard-line', 'desc': 'Create business intelligence dashboards and reporting tools.'},
        {'id': 'is_6', 'title': 'Big Data Engineer', 'icon': 'ri-hard-drive-2-line', 'desc': 'Manage massive data pipelines using Hadoop and Spark.'}
    ],
    'Mechanical': [
        {'id': 'me_1', 'title': 'CAD Designer', 'icon': 'ri-compasses-2-line', 'desc': 'Create detailed 3D models and blueprints using SolidWorks/AutoCAD.'},
        {'id': 'me_2', 'title': 'HVAC Engineer', 'icon': 'ri-temp-hot-line', 'desc': 'Design heating, ventilation, and air conditioning systems.'},
        {'id': 'me_3', 'title': 'Robotics Engineer', 'icon': 'ri-robot-line', 'desc': 'Design and program automated robotic systems.'},
        {'id': 'me_4', 'title': 'Automotive Engineer', 'icon': 'ri-car-line', 'desc': 'Develop and test vehicles and their subsystems.'},
        {'id': 'me_5', 'title': 'Manufacturing Engineer', 'icon': 'ri-settings-3-line', 'desc': 'Optimize production processes and factory layouts.'},
        {'id': 'me_6', 'title': 'Aerospace Engineer', 'icon': 'ri-flight-takeoff-line', 'desc': 'Design aircraft, spacecraft, and related systems.'}
    ],
    'Civil': [
        {'id': 'cv_1', 'title': 'Structural Engineer', 'icon': 'ri-building-line', 'desc': 'Ensure buildings and bridges can withstand environmental forces.'},
        {'id': 'cv_2', 'title': 'Urban Planner', 'icon': 'ri-map-pin-line', 'desc': 'Develop plans and programs for land use in communities.'},
        {'id': 'cv_3', 'title': 'Construction Manager', 'icon': 'ri-tools-line', 'desc': 'Oversee large-scale construction projects from start to finish.'},
        {'id': 'cv_4', 'title': 'Geotechnical Engineer', 'icon': 'ri-earth-line', 'desc': 'Study soil behavior to support foundations and structures.'},
        {'id': 'cv_5', 'title': 'Transportation Engineer', 'icon': 'ri-caravan-line', 'desc': 'Design safe and efficient transportation systems.'},
        {'id': 'cv_6', 'title': 'Environmental Engineer', 'icon': 'ri-plant-line', 'desc': 'Solve environmental problems like water and air pollution.'}
    ],
    'Electronics': [
        {'id': 'ec_1', 'title': 'Embedded Systems Engineer', 'icon': 'ri-cpu-line', 'desc': 'Design microcontrollers and real-time operating systems.'},
        {'id': 'ec_2', 'title': 'VLSI Design Engineer', 'icon': 'ri-shape-2-line', 'desc': 'Design very-large-scale integration integrated circuits.'},
        {'id': 'ec_3', 'title': 'IoT Developer', 'icon': 'ri-sensor-line', 'desc': 'Connect physical devices to the internet for smart applications.'},
        {'id': 'ec_4', 'title': 'Network Engineer', 'icon': 'ri-router-line', 'desc': 'Set up, develop and maintain computer networks.'},
        {'id': 'ec_5', 'title': 'Hardware Engineer', 'icon': 'ri-computer-line', 'desc': 'Design and test physical computer components.'},
        {'id': 'ec_6', 'title': 'Telecom Engineer', 'icon': 'ri-base-station-line', 'desc': 'Design and install telecommunications equipment.'}
    ],
    'Cybersecurity': [
        {'id': 'cy_1', 'title': 'Penetration Tester', 'icon': 'ri-skull-line', 'desc': 'Legally hack into systems to find vulnerabilities (Ethical Hacking).'},
        {'id': 'cy_2', 'title': 'Security Analyst', 'icon': 'ri-shield-check-line', 'desc': 'Monitor networks for security breaches and investigate violations.'},
        {'id': 'cy_3', 'title': 'SOC Analyst', 'icon': 'ri-radar-line', 'desc': 'First line of defense monitoring security alerts and incidents.'},
        {'id': 'cy_4', 'title': 'Cryptographer', 'icon': 'ri-key-line', 'desc': 'Develop algorithms to encrypt sensitive data.'},
        {'id': 'cy_5', 'title': 'Incident Responder', 'icon': 'ri-alarm-warning-line', 'desc': 'Handle the aftermath of security breaches or cyberattacks.'},
        {'id': 'cy_6', 'title': 'Security Architect', 'icon': 'ri-shield-star-line', 'desc': 'Design robust security structures to prevent malware attacks.'}
    ],
    'Default': [
        {'id': 'df_1', 'title': 'Career Readiness', 'icon': 'ri-briefcase-line', 'desc': 'Soft skills and interview preparation.'}
    ]
}

roadmaps = {}

# Generate roadmap data for each job
for dept, jobs in departments.items():
    for job in jobs:
        roadmaps[job['id']] = [
            {
                'id': f"{job['id']}_1",
                'title': f"Introduction to {job['title']}",
                'description': f"Master the fundamental concepts and prerequisites for becoming a {job['title']}. Start with foundational courses.",
                'links': [
                    {'title': 'YouTube: Basics Crash Course', 'url': 'https://www.youtube.com/'},
                    {'title': 'FreeCodeCamp / Coursera Introduction', 'url': 'https://www.coursera.org/'}
                ],
                'quiz': {'question': f"What is a core focus area for a {job['title']}?", 'options': ['Data Analysis', 'The listed description', 'Marketing', 'Sales'], 'answer': 1}
            },
            {
                'id': f"{job['id']}_2",
                'title': "Core Tools & Technologies",
                'description': "Learn the essential software, tools, and methodologies used in the industry.",
                'links': [
                    {'title': 'YouTube: Tooling Tutorial', 'url': 'https://www.youtube.com/'},
                    {'title': 'Documentation & Official Guides', 'url': 'https://developer.mozilla.org/'}
                ],
                'quiz': {'question': "Which tool is commonly used in this workflow?", 'options': ['Photoshop', 'Industry Standard Tools', 'Excel', 'Word'], 'answer': 1}
            },
            {
                'id': f"{job['id']}_3",
                'title': "Advanced Practical Labs",
                'description': "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                'links': [
                    {'title': 'GitHub / Interactive Labs', 'url': 'https://github.com/'},
                    {'title': 'YouTube: Build a complete project', 'url': 'https://www.youtube.com/'}
                ],
                'quiz': {'question': "What is the best way to solidify your skills?", 'options': ['Reading', 'Watching Videos', 'Hands-on Labs', 'Sleeping'], 'answer': 2}
            },
            {
                'id': f"{job['id']}_4",
                'title': "Job Preparation & Interviews",
                'description': "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                'links': [
                    {'title': 'Interview Prep Guide', 'url': 'https://www.pramp.com/'},
                    {'title': 'YouTube: Mock Interviews', 'url': 'https://www.youtube.com/'}
                ],
                'quiz': {'question': "What is essential before applying?", 'options': ['A tailored resume', 'A nap', 'A new computer', 'Nothing'], 'answer': 0}
            }
        ]

# Format data to inject
jobs_json = json.dumps(departments, indent=4)
roadmaps_json = json.dumps(roadmaps, indent=4)

with open(r'c:\Users\mythr\Documents\DayZer0 1.0 1\DayZer0 1.0\DayZer0 1.0\js\app.js', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Inject jobsData
if 'jobsData:' not in code:
    code = code.replace('roadmapsData: {', f'jobsData: {jobs_json},\n\n    roadmapsData: {{')

# 2. Replace roadmapsData
roadmaps_start = code.find('roadmapsData: {')
roadmaps_end = code.find('// Analytics Helpers')

if roadmaps_start != -1 and roadmaps_end != -1:
    code = code[:roadmaps_start] + f"roadmapsData: {roadmaps_json},\n\n    " + code[roadmaps_end:]

# 3. Update views.allTasks
new_allTasks = """
        allTasks: function() {
            const depts = Object.keys(app.jobsData).filter(d => d !== 'Default');
            const icons = {
                'Computer Science': 'ri-code-s-slash-line',
                'Information Science': 'ri-database-2-line',
                'Mechanical': 'ri-settings-3-line',
                'Civil': 'ri-building-line',
                'Electronics': 'ri-cpu-line',
                'Cybersecurity': 'ri-shield-keyhole-line'
            };
            const cardsHtml = depts.map(dept => `
                <div class="glass-card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;cursor:pointer;padding:2rem;text-align:center; transition: all 0.3s ease;" onclick="app.navigate('jobs','${dept}')" onmouseover="this.style.transform='translateY(-5px)'; this.style.borderColor='var(--primary)';" onmouseout="this.style.transform='translateY(0)'; this.style.borderColor='rgba(255,255,255,0.1)';">
                    <i class="${icons[dept] || 'ri-book-line'}" style="font-size:3rem;color:var(--primary); margin-bottom: 0.5rem;"></i>
                    <h3 style="margin:0; font-size: 1.3rem;">${dept}</h3>
                    <p class="text-muted" style="font-size:0.9rem; margin:0;">${app.jobsData[dept].length} Specialized Roles</p>
                    <span class="btn btn-primary" style="margin-top:1rem;font-size:0.9rem;padding:0.5rem 1.2rem; border-radius: 50px;">Explore Careers →</span>
                </div>
            `).join('');

            return `
                <div class="page-container">
                    <div class="hero-banner" style="background:linear-gradient(135deg,rgba(39,39,42,0.8),rgba(24,24,27,0.9));text-align:center; border-radius: 16px; margin-bottom: 3rem;">
                        <div class="hero-content" style="margin:0 auto;">
                            <h1 style="font-size: 2.5rem; margin-bottom: 1rem;"><span class="text-primary">Career</span> Pathways</h1>
                            <p class="text-muted" style="font-size:1.1rem; max-width: 600px; margin: 0 auto;">Select your department to discover specialized job roles and follow a curated Zero-to-Expert roadmap to land your dream job.</p>
                        </div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:2rem;">
                        ${cardsHtml}
                    </div>
                </div>
            `;
        },
"""

code = re.sub(r'allTasks:\s*function\(\)\s*\{[\s\S]*?return\s*`[\s\S]*?`;\s*\},', new_allTasks.strip() + ',', code)

# 4. Add views.jobsList
new_jobsList = """
        jobsList: function(dept) {
            const jobs = app.jobsData[dept] || app.jobsData['Default'];
            
            const jobsHtml = jobs.map(job => `
                <div class="glass-card" style="display:flex;flex-direction:column;gap:1rem;cursor:pointer;padding:1.5rem; transition: all 0.3s ease;" onclick="app.navigate('roadmap','${job.id}|${job.title}')" onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px -5px rgba(99, 102, 241, 0.2)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                    <div style="display:flex; align-items:center; gap: 1rem;">
                        <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(99, 102, 241, 0.1); display:flex; align-items:center; justify-content:center; color: var(--primary);">
                            <i class="${job.icon}" style="font-size: 1.8rem;"></i>
                        </div>
                        <h3 style="margin:0; font-size: 1.2rem; flex:1;">${job.title}</h3>
                    </div>
                    <p class="text-muted" style="font-size:0.9rem; flex:1; margin:0;">${job.desc}</p>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 0.5rem; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem;">
                        <span class="text-muted" style="font-size:0.8rem;"><i class="ri-map-pin-time-line"></i> 4 Stages</span>
                        <span style="color:var(--primary); font-size:0.9rem; font-weight:500;">Start Roadmap <i class="ri-arrow-right-line"></i></span>
                    </div>
                </div>
            `).join('');

            return `
                <div class="page-container">
                    <button class="btn btn-outline" style="margin-bottom:2rem; border-radius:50px; padding: 0.4rem 1.2rem;" onclick="app.navigate('tasks')"><i class="ri-arrow-left-line"></i> Back to Departments</button>
                    
                    <div style="margin-bottom: 2rem;">
                        <h2 style="font-size: 2rem; margin-bottom: 0.5rem;"><span class="text-primary">${dept}</span> Careers</h2>
                        <p class="text-muted" style="font-size: 1.1rem;">Explore highly sought-after roles in your domain.</p>
                    </div>

                    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1.5rem;">
                        ${jobsHtml}
                    </div>
                </div>
            `;
        },
"""

if 'jobsList: function(dept)' not in code:
    code = code.replace('roadmap: function(dept)', new_jobsList.strip() + ',\n\n        roadmap: function(param)')

# 5. Update views.roadmap
# Notice how we replaced roadmap: function(dept) with roadmap: function(param)
new_roadmap = """
        roadmap: function(param) {
            // param is now 'jobId|jobTitle'
            const [jobId, jobTitle] = param.split('|');
            const roadmapData = app.roadmapsData[jobId] || app.roadmapsData['df_1'];
            
            // Find which dept this job belongs to for back navigation
            let parentDept = 'Computer Science';
            for (const [dept, jobs] of Object.entries(app.jobsData)) {
                if (jobs.find(j => j.id === jobId)) {
                    parentDept = dept;
                    break;
                }
            }

            const nodesHtml = roadmapData.map((stage, index) => {
                const statusClass = index === 0 ? 'completed' : (index === 1 ? 'active' : '');
                const icon = index === 0 ? 'ri-check-line' : (index === 1 ? 'ri-play-line' : 'ri-lock-line');
                
                let resourcesHtml = stage.links.map(link => `
                    <a href="${link.url}" target="_blank" style="display:inline-flex; align-items:center; gap:0.5rem; background:rgba(255,255,255,0.05); padding: 0.4rem 0.8rem; border-radius: 6px; color:var(--text); text-decoration:none; font-size:0.85rem; transition: background 0.2s;" onmouseover="this.style.background='rgba(99, 102, 241, 0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                        <i class="${link.title.includes('YouTube') ? 'ri-youtube-fill text-danger' : 'ri-link-m'}"></i>
                        ${link.title}
                    </a>
                `).join(' ');

                return `
                    <div class="timeline-node ${statusClass}">
                        <div class="timeline-marker"><i class="${icon}"></i></div>
                        <div class="timeline-content" onclick="app.navigate('roadmapStage','${parentDept}|${stage.id}')" style="cursor:pointer; position:relative; overflow:hidden;">
                            ${isActive ? '<div style="position:absolute; top:0; right:0; background:var(--primary); color:white; font-size:0.7rem; padding:0.2rem 0.8rem; border-bottom-left-radius:8px;">IN PROGRESS</div>' : ''}
                            <h3 class="text-primary" style="margin-bottom:0.5rem;">${stage.title}</h3>
                            <p style="margin-bottom: 1rem; color: #a1a1aa;">${stage.description}</p>
                            
                            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom: 1rem;">
                                ${resourcesHtml}
                            </div>
                            
                            <div style="display:flex; gap: 0.5rem;">
                                <span class="tag" style="background: rgba(34, 197, 94, 0.1); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.2);"><i class="ri-test-tube-line"></i> 1 Evaluation Lab</span>
                                <span class="tag" style="background: rgba(245, 158, 11, 0.1); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.2);"><i class="ri-medal-line"></i> +50 XP</span>
                            </div>
                        </div>
                    </div>`;
            }).join('');

            return `
                <div class="page-container">
                    <button class="btn btn-outline" style="margin-bottom:2rem; border-radius:50px; padding: 0.4rem 1.2rem;" onclick="app.navigate('jobs', '${parentDept}')"><i class="ri-arrow-left-line"></i> Back to ${parentDept} Careers</button>
                    <div class="hero-banner" style="background:linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(24, 24, 27, 0.9)); border: 1px solid rgba(99, 102, 241, 0.2); text-align:center; margin-bottom: 2rem; border-radius: 16px;">
                        <div class="hero-content" style="margin:0 auto;">
                            <span class="tag" style="background: rgba(99, 102, 241, 0.2); color: var(--primary); margin-bottom: 1rem; font-size: 0.9rem;">Specialized Roadmap</span>
                            <h1 style="font-size: 2.2rem; margin-bottom: 0.5rem;">${jobTitle}</h1>
                            <p class="text-muted" style="font-size:1.1rem; max-width: 600px; margin: 0 auto;">Follow this curated path from Zero to Expert. Complete courses, labs, and assignments to earn your certification.</p>
                        </div>
                    </div>
                    <div class="timeline-container">${nodesHtml}</div>
                </div>
            `;
        },
"""

code = re.sub(r'roadmap:\s*function\([^\)]*\)\s*\{[\s\S]*?return\s*`[\s\S]*?`;\s*\},', new_roadmap.strip() + ',', code)

# 6. Update app.navigate
# Add routing for 'jobs'
if "if (path === 'jobs') {" not in code:
    code = code.replace("if (path === 'task') {", "if (path === 'jobs') {\n            contentDiv.innerHTML = this.views.jobsList(param);\n        } else if (path === 'task') {")

with open(r'c:\Users\mythr\Documents\DayZer0 1.0 1\DayZer0 1.0\DayZer0 1.0\js\app.js', 'w', encoding='utf-8') as f:
    f.write(code)

print("Successfully generated and injected jobs/roadmaps data.")
