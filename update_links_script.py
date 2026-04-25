import re
import json

app_js_path = r'c:\Users\User\Documents\DayZer0 1.0 1\DayZer0 1.0 1\DayZer0 1.0\DayZer0 1.0\js\app.js'

with open(app_js_path, 'r', encoding='utf-8') as f:
    content = f.read()

courses_mapping = {
    "cs_1": [{"title": "Berkeley CS169: Software Engineering", "url": "https://cs169.saas-class.org/"}, {"title": "MIT 6.1020: Software Construction", "url": "https://ocw.mit.edu/courses/6-031-software-construction-spring-2016/"}],
    "cs_2": [{"title": "MIT 6.5840: Distributed Systems", "url": "https://pdos.csail.mit.edu/6.824/"}, {"title": "CMU 15-445: Database Systems", "url": "https://15445.courses.cs.cmu.edu/"}],
    "cs_3": [{"title": "Stanford CS142: Web Applications", "url": "https://web.stanford.edu/class/cs142/"}, {"title": "Harvard CS50W: Web Programming", "url": "https://cs50.harvard.edu/web/"}],
    "cs_4": [{"title": "Stanford CS244: Advanced Computer Networks", "url": "https://cs244.stanford.edu/"}, {"title": "MIT 6.824: Distributed Systems", "url": "https://pdos.csail.mit.edu/6.824/"}],
    "cs_5": [{"title": "MIT 6.826: Principles of Computer Systems", "url": "https://ocw.mit.edu/courses/6-826-principles-of-computer-systems-fall-2020/"}, {"title": "NPTEL: Cloud Computing", "url": "https://nptel.ac.in/courses/106105167"}],
    "cs_6": [{"title": "Stanford CS193P: iOS Application Development", "url": "https://cs193p.sites.stanford.edu/"}, {"title": "Vanderbilt: Android App Development", "url": "https://www.coursera.org/specializations/android-app-development"}],
    
    "is_1": [{"title": "MIT 15.071: The Analytics Edge", "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"}, {"title": "Berkeley Data 8: Foundations of Data Science", "url": "http://data8.org/"}],
    "is_2": [{"title": "Stanford CS229: Machine Learning", "url": "https://cs229.stanford.edu/"}, {"title": "Harvard CS109a: Data Science", "url": "https://harvard-iacs.github.io/2019-CS109A/"}],
    "is_3": [{"title": "Stanford CS231n: Deep Learning for Computer Vision", "url": "http://cs231n.stanford.edu/"}, {"title": "MIT 6.S191: Deep Learning", "url": "http://introtodeeplearning.com/"}],
    "is_4": [{"title": "CMU 15-721: Advanced Database Systems", "url": "https://15721.courses.cs.cmu.edu/"}, {"title": "Berkeley CS186: Intro to Database Systems", "url": "https://cs186berkeley.net/"}],
    "is_5": [{"title": "Stanford CS246: Mining Massive Data Sets", "url": "http://cs246.stanford.edu/"}, {"title": "UW: Data Visualization", "url": "https://csep512.cs.washington.edu/"}],
    "is_6": [{"title": "Berkeley CS286: Big Data Systems", "url": "https://amplab.cs.berkeley.edu/"}, {"title": "Stanford CS246: Mining Massive Data Sets", "url": "http://cs246.stanford.edu/"}],
    
    "me_1": [{"title": "MIT 2.007: Design and Manufacturing I", "url": "https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/"}, {"title": "Cornell: Hands-on Intro to Engineering Simulations", "url": "https://www.edx.org/course/a-hands-on-introduction-to-engineering-simulations"}],
    "me_2": [{"title": "MIT 2.42: General Thermodynamics", "url": "https://ocw.mit.edu/courses/2-42-general-thermodynamics-fall-2008/"}, {"title": "NPTEL: Refrigeration and Air Conditioning", "url": "https://nptel.ac.in/courses/112105129"}],
    "me_3": [{"title": "Stanford CS223A: Introduction to Robotics", "url": "https://see.stanford.edu/Course/CS223A"}, {"title": "MIT 2.12: Introduction to Robotics", "url": "https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/"}],
    "me_4": [{"title": "Chalmers: Intro to Autonomous Vehicles", "url": "https://www.edx.org/course/introduction-to-autonomous-vehicles"}, {"title": "NPTEL: Vehicle Dynamics", "url": "https://nptel.ac.in/courses/107106080"}],
    "me_5": [{"title": "MIT 2.810: Manufacturing Processes and Systems", "url": "https://ocw.mit.edu/courses/2-810-manufacturing-processes-and-systems-fall-2016/"}, {"title": "NPTEL: Advanced Manufacturing Processes", "url": "https://nptel.ac.in/courses/112107144"}],
    "me_6": [{"title": "MIT 16.00: Introduction to Aerospace Engineering", "url": "https://ocw.mit.edu/courses/16-00-introduction-to-aerospace-engineering-and-design-spring-2003/"}, {"title": "Stanford AA222: Engineering Design Optimization", "url": "https://aa222.stanford.edu/"}],
    
    "cv_1": [{"title": "MIT 1.050: Solid Mechanics", "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"}, {"title": "NPTEL: Structural Dynamics", "url": "https://nptel.ac.in/courses/105101006"}],
    "cv_2": [{"title": "MIT 11.205: Intro to Spatial Analysis", "url": "https://ocw.mit.edu/courses/11-205-introduction-to-spatial-analysis-fall-2019/"}, {"title": "Harvard GSD: The Architectural Imagination", "url": "https://www.edx.org/course/the-architectural-imagination"}],
    "cv_3": [{"title": "MIT 1.040: Project Management", "url": "https://ocw.mit.edu/courses/1-040-project-management-spring-2004/"}, {"title": "Columbia: Construction Project Management", "url": "https://www.coursera.org/specializations/construction-management"}],
    "cv_4": [{"title": "MIT 1.361: Advanced Soil Mechanics", "url": "https://ocw.mit.edu/courses/1-361-advanced-soil-mechanics-fall-2004/"}, {"title": "NPTEL: Geotechnical Engineering", "url": "https://nptel.ac.in/courses/105105168"}],
    "cv_5": [{"title": "MIT 1.221: Transportation Systems Analysis", "url": "https://ocw.mit.edu/courses/1-221j-transportation-systems-analysis-demand-and-economics-fall-2008/"}, {"title": "NPTEL: Transportation Engineering", "url": "https://nptel.ac.in/courses/105101087"}],
    "cv_6": [{"title": "Stanford CEE 270: Movement of Fate", "url": "https://cee.stanford.edu/"}, {"title": "MIT 1.74: Groundwater Hydrology", "url": "https://ocw.mit.edu/courses/1-74-groundwater-hydrology-fall-2006/"}],
    
    "ec_1": [{"title": "UT Austin: Embedded Systems", "url": "https://edx.org/course/embedded-systems-shape-the-world-microcontroller-i"}, {"title": "MIT 6.08: Interconnected Embedded Systems", "url": "https://iesc.mit.edu/"}],
    "ec_2": [{"title": "MIT 6.374: Digital Integrated Circuits", "url": "https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/"}, {"title": "NPTEL: VLSI Design", "url": "https://nptel.ac.in/courses/117101058"}],
    "ec_3": [{"title": "Stanford EE285: Embedded Systems Workshop", "url": "https://ee285.stanford.edu/"}, {"title": "Columbia: Interconnecting Smart Objects", "url": "https://www.coursera.org/learn/iot"}],
    "ec_4": [{"title": "Stanford CS144: Introduction to Computer Networking", "url": "https://cs144.github.io/"}, {"title": "MIT 6.829: Computer Networks", "url": "https://ocw.mit.edu/courses/6-829-computer-networks-fall-2002/"}],
    "ec_5": [{"title": "MIT 6.004: Computation Structures", "url": "https://6004.mit.edu/"}, {"title": "Stanford EE108: Digital Systems Design", "url": "https://ee108.stanford.edu/"}],
    "ec_6": [{"title": "MIT 6.450: Principles of Digital Communications", "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"}, {"title": "NPTEL: Principles of Communication", "url": "https://nptel.ac.in/courses/117102059"}],
    
    "cy_1": [{"title": "Stanford CS253: Web Security", "url": "https://cs253.stanford.edu/"}, {"title": "OffSec: Penetration Testing with Kali", "url": "https://www.offsec.com/pwk/"}],
    "cy_2": [{"title": "MIT 6.858: Computer Systems Security", "url": "https://css.csail.mit.edu/6.858/2022/"}, {"title": "SANS: SEC401 Security Essentials", "url": "https://www.sans.org/cyber-security-courses/security-essentials-network-endpoint-cloud/"}],
    "cy_3": [{"title": "Maryland: Usable Security", "url": "https://www.coursera.org/learn/usable-security"}, {"title": "SANS: SEC450 Blue Team Fundamentals", "url": "https://www.sans.org/cyber-security-courses/blue-team-fundamentals-security-operations-analysis/"}],
    "cy_4": [{"title": "Stanford CS255: Introduction to Cryptography", "url": "https://crypto.stanford.edu/~dabo/cs255/"}, {"title": "MIT 6.875: Cryptography and Cryptanalysis", "url": "https://ocw.mit.edu/courses/6-875-cryptography-and-cryptanalysis-spring-2005/"}],
    "cy_5": [{"title": "CMU: Intro to Computer Security", "url": "https://www.cylab.cmu.edu/education/index.html"}, {"title": "SANS: FOR508 Advanced Incident Response", "url": "https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training/"}],
    "cy_6": [{"title": "Berkeley CS161: Computer Security", "url": "https://cs161.org/"}, {"title": "Stanford CS155: Computer and Network Security", "url": "https://cs155.stanford.edu/"}],
    
    "df_1": [{"title": "Stanford: Designing Your Career", "url": "https://lifedesignlab.stanford.edu/"}, {"title": "MIT: Career Success", "url": "https://capd.mit.edu/"}]
}

def replace_links(match):
    full_match = match.group(0)
    job_id = match.group(1) # e.g., cs_1
    
    links = courses_mapping.get(job_id, courses_mapping["df_1"])
    
    # Generate the replacement links string
    links_str = ',\n                    '.join([
        f'{{\n                        "title": "{link["title"]}",\n                        "url": "{link["url"]}"\n                    }}'
        for link in links
    ])
    
    # Replace the contents of the links array in the matched string
    new_match = re.sub(r'"links": \[[^\]]+\]', f'"links": [\n                    {links_str}\n                ]', full_match)
    
    return new_match

# We want to match each step object that has an id like "cs_1_1"
# We match from "id": "xx_y_z" to "quiz": {
pattern = r'"id":\s*"(([a-z]+_\d+)_\d+)"[\s\S]*?"quiz":\s*\{'

new_content = re.sub(pattern, replace_links, content)

with open(app_js_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated links successfully.")
