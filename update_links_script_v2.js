const fs = require('fs');
const appJsPath = String.raw`c:\Users\User\Documents\DayZer0 1.0 1\DayZer0 1.0 1\DayZer0 1.0\DayZer0 1.0\js\app.js`;
let content = fs.readFileSync(appJsPath, 'utf8');

const baseLinks = {
    "cs": {
        intro: [
            {"title": "MIT 6.006: Introduction to Algorithms", "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"},
            {"title": "Stanford CS106B: Programming Abstractions", "url": "https://web.stanford.edu/class/cs106b/"}
        ],
        jobs: [
            {"title": "LeetCode: Blind 75", "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"},
            {"title": "System Design Primer", "url": "https://github.com/donnemartin/system-design-primer"}
        ]
    },
    "is": {
        intro: [
            {"title": "Berkeley Data 8: Foundations of Data Science", "url": "http://data8.org/"},
            {"title": "MIT 15.071: The Analytics Edge", "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"}
        ],
        jobs: [
            {"title": "Kaggle Competitions", "url": "https://www.kaggle.com/competitions"},
            {"title": "Towards Data Science Interview Guide", "url": "https://towardsdatascience.com/"}
        ]
    },
    "me": {
        intro: [
            {"title": "MIT 2.001: Mechanics & Materials", "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"},
            {"title": "NPTEL: Engineering Mechanics", "url": "https://nptel.ac.in/courses/112103109"}
        ],
        jobs: [
            {"title": "ASME Engineering Network", "url": "https://www.asme.org/"},
            {"title": "Mechanical Engineering Technical Interview Prep", "url": "https://www.engineering.com/"}
        ]
    },
    "cv": {
        intro: [
            {"title": "MIT 1.050: Solid Mechanics", "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"},
            {"title": "NPTEL: Civil Engineering Fundamentals", "url": "https://nptel.ac.in/courses/105105104"}
        ],
        jobs: [
            {"title": "ASCE Career Resources", "url": "https://www.asce.org/careers"},
            {"title": "Civil Engineering Certification Boards", "url": "https://www.nspe.org/"}
        ]
    },
    "ec": {
        intro: [
            {"title": "MIT 6.002: Circuits and Electronics", "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"},
            {"title": "NPTEL: Basic Electronics", "url": "https://nptel.ac.in/courses/117103063"}
        ],
        jobs: [
            {"title": "IEEE Career Center", "url": "https://careers.ieee.org/"},
            {"title": "Hardware/Electronics Interview Prep", "url": "https://www.allaboutcircuits.com/"}
        ]
    },
    "cy": {
        intro: [
            {"title": "Stanford CS253: Web Security", "url": "https://cs253.stanford.edu/"},
            {"title": "MIT 6.858: Computer Systems Security", "url": "https://css.csail.mit.edu/6.858/2022/"}
        ],
        jobs: [
            {"title": "HackTheBox Academy", "url": "https://academy.hackthebox.com/"},
            {"title": "SANS Institute Certifications", "url": "https://www.giac.org/"}
        ]
    },
    "df": {
        intro: [
            {"title": "Harvard: Professional Communication", "url": "https://pll.harvard.edu/course/professional-communication"},
            {"title": "Stanford: Designing Your Career", "url": "https://lifedesignlab.stanford.edu/"}
        ],
        jobs: [
            {"title": "Mock Interviews & Resume Reviews", "url": "https://pramp.com"},
            {"title": "LinkedIn Learning: Job Search Strategies", "url": "https://www.linkedin.com/learning/paths/finding-a-job"}
        ]
    }
};

const specificTools = {
    // CS
    "cs_1": {t1: "React Advanced Patterns", t2: "Frontend System Design", u1: "https://react.dev/learn", u2: "https://www.greatfrontend.com/"},
    "cs_2": {t1: "Designing Data-Intensive Applications", t2: "CMU 15-445: Database Systems", u1: "https://dataintensive.net/", u2: "https://15445.courses.cs.cmu.edu/"},
    "cs_3": {t1: "Fullstack Open", t2: "Microservices Architecture", u1: "https://fullstackopen.com/en/", u2: "https://microservices.io/"},
    "cs_4": {t1: "AWS Certified Solutions Architect", t2: "Kubernetes The Hard Way", u1: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", u2: "https://github.com/kelseyhightower/kubernetes-the-hard-way"},
    "cs_5": {t1: "Terraform Official Tutorials", t2: "GitHub Actions CI/CD", u1: "https://developer.hashicorp.com/terraform/tutorials", u2: "https://docs.github.com/en/actions"},
    "cs_6": {t1: "Stanford CS193P: iOS Application Development", t2: "Android Developer Guides", u1: "https://cs193p.sites.stanford.edu/", u2: "https://developer.android.com/guide"},
    
    // IS
    "is_1": {t1: "Google Data Analytics Certificate", t2: "Advanced SQL Profiling", u1: "https://grow.google/certificates/data-analytics/", u2: "https://mode.com/sql-tutorial/"},
    "is_2": {t1: "Stanford CS229: Machine Learning", t2: "Fast.ai Practical Deep Learning", u1: "https://cs229.stanford.edu/", u2: "https://course.fast.ai/"},
    "is_3": {t1: "Stanford CS231n: CNNs for Visual Recognition", t2: "Hugging Face Transformers", u1: "http://cs231n.stanford.edu/", u2: "https://huggingface.co/course/"},
    "is_4": {t1: "Berkeley CS186: Database Systems", t2: "PostgreSQL Advanced Performance", u1: "https://cs186berkeley.net/", u2: "https://www.postgresql.org/docs/"},
    "is_5": {t1: "UW Data Visualization", t2: "Tableau Advanced Training", u1: "https://csep512.cs.washington.edu/", u2: "https://www.tableau.com/learn/training"},
    "is_6": {t1: "Apache Spark Documentation", t2: "Confluent Kafka Tutorials", u1: "https://spark.apache.org/docs/latest/", u2: "https://developer.confluent.io/"},

    // ME
    "me_1": {t1: "SolidWorks Tutorials", t2: "AutoCAD Official Training", u1: "https://my.solidworks.com/training", u2: "https://www.autodesk.com/training"},
    "me_2": {t1: "MIT 2.42: General Thermodynamics", t2: "ASHRAE HVAC Standards", u1: "https://ocw.mit.edu/courses/2-42-general-thermodynamics-fall-2008/", u2: "https://www.ashrae.org/"},
    "me_3": {t1: "Stanford CS223A: Introduction to Robotics", t2: "ROS2 Documentation", u1: "https://see.stanford.edu/Course/CS223A", u2: "https://docs.ros.org/"},
    "me_4": {t1: "Chalmers: Autonomous Vehicles", t2: "NPTEL: Vehicle Dynamics", u1: "https://www.edx.org/course/introduction-to-autonomous-vehicles", u2: "https://nptel.ac.in/courses/107106080"},
    "me_5": {t1: "MIT 2.810: Manufacturing Processes", t2: "Six Sigma Lean Certification", u1: "https://ocw.mit.edu/courses/2-810-manufacturing-processes-and-systems-fall-2016/", u2: "https://www.asq.org/"},
    "me_6": {t1: "MIT 16.00: Aerospace Engineering", t2: "Stanford AA222: Design Optimization", u1: "https://ocw.mit.edu/courses/16-00-introduction-to-aerospace-engineering-and-design-spring-2003/", u2: "https://aa222.stanford.edu/"},

    // CV
    "cv_1": {t1: "NPTEL: Structural Dynamics", t2: "ETABS & SAP2000 Tutorials", u1: "https://nptel.ac.in/courses/105101006", u2: "https://www.csiamerica.com/"},
    "cv_2": {t1: "MIT 11.205: Spatial Analysis", t2: "ArcGIS Advanced Training", u1: "https://ocw.mit.edu/courses/11-205-introduction-to-spatial-analysis-fall-2019/", u2: "https://www.esri.com/training/"},
    "cv_3": {t1: "MIT 1.040: Project Management", t2: "Primavera P6 Tutorials", u1: "https://ocw.mit.edu/courses/1-040-project-management-spring-2004/", u2: "https://www.oracle.com/industries/construction-engineering/primavera-p6/"},
    "cv_4": {t1: "MIT 1.361: Advanced Soil Mechanics", t2: "GeoStudio Training", u1: "https://ocw.mit.edu/courses/1-361-advanced-soil-mechanics-fall-2004/", u2: "https://www.geoslope.com/learning"},
    "cv_5": {t1: "MIT 1.221: Transportation Systems", t2: "PTV Vissim Simulation", u1: "https://ocw.mit.edu/courses/1-221j-transportation-systems-analysis-demand-and-economics-fall-2008/", u2: "https://www.ptvgroup.com/"},
    "cv_6": {t1: "Stanford CEE 270: Movement of Fate", t2: "EPA Water Quality Modeling", u1: "https://cee.stanford.edu/", u2: "https://www.epa.gov/"},

    // EC
    "ec_1": {t1: "UT Austin: Embedded Systems", t2: "ARM Cortex-M Programming", u1: "https://edx.org/course/embedded-systems-shape-the-world-microcontroller-i", u2: "https://developer.arm.com/"},
    "ec_2": {t1: "MIT 6.374: Digital Integrated Circuits", t2: "Verilog & VHDL Modeling", u1: "https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/", u2: "https://nptel.ac.in/courses/117108040"},
    "ec_3": {t1: "Stanford EE285: Embedded Systems", t2: "AWS IoT Core Masterclass", u1: "https://ee285.stanford.edu/", u2: "https://aws.amazon.com/iot-core/"},
    "ec_4": {t1: "Stanford CS144: Computer Networking", t2: "Cisco CCNA/CCNP Training", u1: "https://cs144.github.io/", u2: "https://www.cisco.com/c/en/us/training-events/training-certifications.html"},
    "ec_5": {t1: "MIT 6.004: Computation Structures", t2: "Altium Designer PCB Routing", u1: "https://6004.mit.edu/", u2: "https://www.altium.com/training"},
    "ec_6": {t1: "MIT 6.450: Digital Communications", t2: "5G Architecture Deep Dive", u1: "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/", u2: "https://www.coursera.org/learn/5g-architecture"},

    // CY
    "cy_1": {t1: "OffSec: Penetration Testing with Kali", t2: "PortSwigger Web Security Academy", u1: "https://www.offsec.com/pwk/", u2: "https://portswigger.net/web-security"},
    "cy_2": {t1: "MIT 6.858: Computer Systems Security", t2: "SANS: SEC401 Security Essentials", u1: "https://css.csail.mit.edu/6.858/2022/", u2: "https://www.sans.org/cyber-security-courses/security-essentials-network-endpoint-cloud/"},
    "cy_3": {t1: "Maryland: Usable Security", t2: "Splunk Core Certified Power User", u1: "https://www.coursera.org/learn/usable-security", u2: "https://www.splunk.com/en_us/training.html"},
    "cy_4": {t1: "Stanford CS255: Introduction to Cryptography", t2: "MIT 6.875: Cryptography and Cryptanalysis", u1: "https://crypto.stanford.edu/~dabo/cs255/", u2: "https://ocw.mit.edu/courses/6-875-cryptography-and-cryptanalysis-spring-2005/"},
    "cy_5": {t1: "CMU: Intro to Computer Security", t2: "SANS: FOR508 Advanced Incident Response", u1: "https://www.cylab.cmu.edu/education/index.html", u2: "https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training/"},
    "cy_6": {t1: "Berkeley CS161: Computer Security", t2: "Stanford CS155: Network Security", u1: "https://cs161.org/", u2: "https://cs155.stanford.edu/"},
    
    // DF
    "df_1": {t1: "Effective Technical Communication", t2: "Agile & Scrum Fundamentals", u1: "https://www.edx.org/course/effective-communication", u2: "https://www.scrum.org/pathway/scrum-master"}
};

// We match from "id": "xx_y_z" to "quiz": {
const pattern = /"id":\s*"(([a-z]+_\d+)_\d+)"[\s\S]*?"quiz":\s*\{/g;

const newContent = content.replace(pattern, (match, fullId, jobId) => {
    // fullId is "cs_1_1", jobId is "cs_1"
    const parts = fullId.split('_');
    const domain = parts[0]; // "cs"
    const step = parts[2]; // "1", "2", "3", "4"
    
    const base = baseLinks[domain] || baseLinks["df"];
    const specific = specificTools[jobId] || specificTools["df_1"];
    
    let links = [];
    if (step === '1') {
        links = base.intro;
    } else if (step === '2') {
        links = [
            { title: specific.t1, url: specific.u1 },
            { title: specific.t2, url: specific.u2 }
        ];
    } else if (step === '3') {
        links = [
            { title: `${specific.t1} Advanced Labs`, url: specific.u1 },
            { title: `Real-World Projects & Capstones`, url: "https://github.com/explore" }
        ];
    } else if (step === '4') {
        links = base.jobs;
    } else {
        links = base.intro;
    }
    
    const linksStr = links.map(link => 
        `{\n                        "title": "${link.title}",\n                        "url": "${link.url}"\n                    }`
    ).join(',\n                    ');
    
    return match.replace(/"links": \[[^\]]+\]/, `"links": [\n                    ${linksStr}\n                ]`);
});

fs.writeFileSync(appJsPath, newContent, 'utf8');
console.log("Updated specific step-by-step links successfully.");
