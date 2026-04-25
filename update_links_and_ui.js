const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js', 'app.js');
let code = fs.readFileSync(filePath, 'utf-8');

// 1. Extract roadmapsData using eval (since it's a JS object, we'll parse it)
// A safer way is to find the object bounds, parse it, modify it, and write it back.
const roadmapsStart = code.indexOf('roadmapsData: {');
const roadmapsEnd = code.indexOf('// Analytics Helpers');

if (roadmapsStart === -1 || roadmapsEnd === -1) {
    console.error("Could not find roadmapsData bounds.");
    process.exit(1);
}

// Extract the raw object string
let roadmapsStr = code.substring(roadmapsStart + 'roadmapsData: '.length, roadmapsEnd).trim();
if (roadmapsStr.endsWith(',')) {
    roadmapsStr = roadmapsStr.slice(0, -1);
}

// Evaluate it to an object safely
const roadmapsData = eval('(' + roadmapsStr + ')');

// 2. Modify the links to point to rigorous engineering courses
for (const jobId in roadmapsData) {
    const stages = roadmapsData[jobId];
    stages.forEach((stage, index) => {
        let toughLinks = [];
        
        if (jobId.startsWith('cs_')) {
            toughLinks = [
                { title: 'MIT OCW: Introduction to Algorithms', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/' },
                { title: 'Stanford Online: Advanced Computer Science', url: 'https://online.stanford.edu/programs/advanced-computer-science-graduate-program' },
                { title: 'Harvard CS50', url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science' }
            ];
        } else if (jobId.startsWith('me_')) {
            toughLinks = [
                { title: 'NPTEL: Advanced Mechanical Engineering', url: 'https://nptel.ac.in/courses/112105123' },
                { title: 'MIT OCW: Mechanics & Materials', url: 'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/' },
                { title: 'SolidWorks Official Training', url: 'https://my.solidworks.com/training' }
            ];
        } else if (jobId.startsWith('ec_')) {
            toughLinks = [
                { title: 'NPTEL: Electronics and Communication', url: 'https://nptel.ac.in/courses/117105143' },
                { title: 'MIT OCW: Circuits and Electronics', url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/' },
                { title: 'All About Circuits: Advanced Labs', url: 'https://www.allaboutcircuits.com/video-lectures/' }
            ];
        } else if (jobId.startsWith('cv_')) {
            toughLinks = [
                { title: 'NPTEL: Civil Engineering - Structural Analysis', url: 'https://nptel.ac.in/courses/105105166' },
                { title: 'MIT OCW: Civil and Environmental Engineering', url: 'https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/' },
                { title: 'StructX Engineering Resources', url: 'https://structx.com/' }
            ];
        } else if (jobId.startsWith('cy_')) {
            toughLinks = [
                { title: 'HackTheBox Academy', url: 'https://academy.hackthebox.com/' },
                { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
                { title: 'SANS Cyber Aces Online', url: 'https://www.cyberaces.org/' }
            ];
        } else if (jobId.startsWith('is_')) {
            toughLinks = [
                { title: 'Stanford CS229: Machine Learning', url: 'https://cs229.stanford.edu/' },
                { title: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/' },
                { title: 'Kaggle Learn', url: 'https://www.kaggle.com/learn' }
            ];
        } else {
            toughLinks = [
                { title: 'Coursera: Career Success Specialization', url: 'https://www.coursera.org/specializations/career-success' },
                { title: 'edX: Professional Skills', url: 'https://www.edx.org/course/professional-skills' }
            ];
        }
        
        // Pick 2 links randomly or based on index to ensure variety
        stage.links = [
            toughLinks[index % toughLinks.length],
            toughLinks[(index + 1) % toughLinks.length]
        ];
    });
}

// Convert back to JSON
const newRoadmapsStr = JSON.stringify(roadmapsData, null, 4);

// Replace in code
code = code.substring(0, roadmapsStart) + `roadmapsData: ${newRoadmapsStr},\n\n    ` + code.substring(roadmapsEnd);

// 3. Append the new roadmapStage view after the roadmap view
const new_roadmapStage = `
        roadmapStage: function(param) {
            const [parentDept, stageId] = param.split('|');
            
            // Find which job this stage belongs to by searching through roadmapsData
            let jobId = null;
            let currentStage = null;
            let stageIndex = -1;
            
            for (const [jid, stages] of Object.entries(app.roadmapsData)) {
                const idx = stages.findIndex(s => s.id === stageId);
                if (idx !== -1) {
                    jobId = jid;
                    currentStage = stages[idx];
                    stageIndex = idx;
                    break;
                }
            }
            
            if (!currentStage) {
                return \`
                    <div class="page-container">
                        <h2>Stage not found.</h2>
                        <button class="btn btn-outline" onclick="app.navigate('tasks')">Back</button>
                    </div>
                \`;
            }

            const linksHtml = currentStage.links.map(l => \`
                <div class="glass-card" style="padding: 1.5rem; margin-bottom: 1rem; border: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: space-between; border-radius: 12px; transition: background 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.03)'">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i class="ri-link-m" style="color: #a1a1aa; font-size: 1.2rem;"></i>
                        <div style="display: flex; flex-direction: column;">
                            <h4 style="margin: 0; font-size: 1.1rem; font-weight: 500;">\${l.title}</h4>
                            <span style="color: #71717a; font-size: 0.85rem; margin-top: 0.2rem;">\${l.url}</span>
                        </div>
                    </div>
                    <a href="\${l.url}" target="_blank" style="color: var(--primary); font-size: 1.4rem; text-decoration: none;">
                        <i class="ri-external-link-line"></i>
                    </a>
                </div>
            \`).join('');

            return \`
                <div class="page-container" style="max-width: 900px; margin: 0 auto; padding-top: 2rem;">
                    
                    <button class="btn btn-outline" style="border-radius: 50px; padding: 0.4rem 1.2rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;" onclick="app.navigate('roadmap','\${parentDept}|\${jobId}')">
                        <i class="ri-arrow-left-line"></i> Back to Roadmap
                    </button>
                    
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                        <i class="ri-map-pin-line" style="font-size: 2rem; color: white;"></i>
                        <h1 style="margin: 0; font-size: 2rem;">\${currentStage.title}</h1>
                    </div>
                    
                    <div class="glass-card" style="padding: 2rem; border-radius: 16px; background: rgba(39, 39, 42, 0.4); border: 1px solid rgba(255,255,255,0.05); margin-bottom: 3rem;">
                        <p style="margin: 0; color: #a1a1aa; font-size: 1.1rem; line-height: 1.6;">\${currentStage.description}</p>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1.5rem;">
                        <i class="ri-book-read-line" style="font-size: 1.4rem; color: #a1a1aa;"></i>
                        <h2 style="margin: 0; font-size: 1.4rem; color: white;">Recommended Resources</h2>
                    </div>
                    
                    <div style="margin-bottom: 3rem;">
                        \${linksHtml}
                    </div>
                    
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.3); border-radius: 16px; padding: 3rem; text-align: center; background: rgba(99, 102, 241, 0.05);">
                        <h3 style="margin: 0 0 1rem 0; font-size: 1.5rem;">Ready for the next step?</h3>
                        <p style="color: #a1a1aa; margin: 0 0 2rem 0;">Take the evaluation to unlock the next checkpoint.</p>
                        <button class="btn btn-primary" style="padding: 0.8rem 2rem; font-size: 1.1rem; border-radius: 8px; box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);" onclick="app.navigate('evaluation', '\${parentDept}|\${stageId}')">
                            Start Evaluation
                        </button>
                    </div>
                </div>
            \`;
        },
`;

// Inject roadmapStage right before the "analytics" section (which we used as roadmapsEnd previously)
// Better yet, just replace `roadmap: function(param) { ... },` by appending it after.
// We'll use regex to find the end of `roadmap: function` and insert `roadmapStage`.

// Using a small trick: look for `roadmap: function` and its closing brace.
// Since `roadmap: function` ends with `</div>\n            \`;\n        },`
const roadmapEndMatch = code.match(/roadmap:\s*function\([^\)]*\)\s*\{[\s\S]*?return\s*`[\s\S]*?`;\s*\},/);
if (roadmapEndMatch) {
    // If roadmapStage already exists, we should replace it to avoid duplicates.
    const hasRoadmapStage = code.includes('roadmapStage: function(param)');
    if (hasRoadmapStage) {
        code = code.replace(/roadmapStage:\s*function\([^\)]*\)\s*\{[\s\S]*?return\s*`[\s\S]*?`;\s*\},/g, new_roadmapStage.trim() + ',');
    } else {
        code = code.replace(roadmapEndMatch[0], roadmapEndMatch[0] + '\\n\\n' + new_roadmapStage.trim() + ',');
    }
} else {
    console.error("Could not find roadmap view to append roadmapStage.");
    process.exit(1);
}

// 4. Update the onclick inside the roadmap view to make sure it passes job ID properly.
// The roadmap view currently has: onclick="app.navigate('roadmapStage','\${parentDept}|\${stage.id}')"
// Wait, parentDept doesn't help `roadmapStage` figure out `jobId` if `jobId` isn't passed!
// But our new `roadmapStage` actually parses `app.roadmapsData` to find `jobId` from `stageId`.
// So the existing onclick is PERFECT: `onclick="app.navigate('roadmapStage','\${parentDept}|\${stage.id}')"`

fs.writeFileSync(filePath, code);
console.log("Successfully injected rigorous links and updated roadmapStage UI.");
