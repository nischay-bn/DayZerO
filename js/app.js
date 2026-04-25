// app.js - Main Application Logic

const app = {
    currentRole: null, // 'student' or 'admin'
    currentRoute: 'login',
    loginFormState: null, // null, 'student', or 'admin'
    currentUser: null, // Will hold { name, usn, department } or { code, department }


    // Mock Data
    studentsData: [],
    studentMetrics: { coursesCompleted: 0, timeTaken: '0 hrs', accuracy: '0%', learningSpeed: 'Normal' },
    tasks: [],

    jobsData: {
        "Computer Science": [
            {
                "id": "cs_1",
                "title": "Frontend Developer",
                "icon": "ri-layout-masonry-line",
                "desc": "Specialists in user interfaces, HTML, CSS, React, and Vue."
            },
            {
                "id": "cs_2",
                "title": "Backend Developer",
                "icon": "ri-server-line",
                "desc": "Experts in server logic, APIs, Node.js, Python, and Databases."
            },
            {
                "id": "cs_3",
                "title": "Full Stack Engineer",
                "icon": "ri-code-s-slash-line",
                "desc": "Masters of both frontend and backend development."
            },
            {
                "id": "cs_4",
                "title": "Cloud Architect",
                "icon": "ri-cloud-line",
                "desc": "Design and manage scalable cloud infrastructure on AWS/GCP."
            },
            {
                "id": "cs_5",
                "title": "DevOps Engineer",
                "icon": "ri-rocket-line",
                "desc": "Streamline deployment pipelines with Docker, K8s, and CI/CD."
            },
            {
                "id": "cs_6",
                "title": "Mobile App Developer",
                "icon": "ri-smartphone-line",
                "desc": "Build native and cross-platform mobile apps for iOS & Android."
            }
        ],
        "Information Science": [
            {
                "id": "is_1",
                "title": "Data Analyst",
                "icon": "ri-bar-chart-line",
                "desc": "Analyze complex data sets to provide actionable business insights."
            },
            {
                "id": "is_2",
                "title": "Data Scientist",
                "icon": "ri-line-chart-line",
                "desc": "Build predictive models and dive deep into big data."
            },
            {
                "id": "is_3",
                "title": "Machine Learning Engineer",
                "icon": "ri-robot-line",
                "desc": "Design AI models and deploy them to production."
            },
            {
                "id": "is_4",
                "title": "Database Administrator",
                "icon": "ri-database-2-line",
                "desc": "Ensure database performance, security, and availability."
            },
            {
                "id": "is_5",
                "title": "BI Developer",
                "icon": "ri-dashboard-line",
                "desc": "Create business intelligence dashboards and reporting tools."
            },
            {
                "id": "is_6",
                "title": "Big Data Engineer",
                "icon": "ri-hard-drive-2-line",
                "desc": "Manage massive data pipelines using Hadoop and Spark."
            }
        ],
        "Mechanical": [
            {
                "id": "me_1",
                "title": "CAD Designer",
                "icon": "ri-compasses-2-line",
                "desc": "Create detailed 3D models and blueprints using SolidWorks/AutoCAD."
            },
            {
                "id": "me_2",
                "title": "HVAC Engineer",
                "icon": "ri-temp-hot-line",
                "desc": "Design heating, ventilation, and air conditioning systems."
            },
            {
                "id": "me_3",
                "title": "Robotics Engineer",
                "icon": "ri-robot-line",
                "desc": "Design and program automated robotic systems."
            },
            {
                "id": "me_4",
                "title": "Automotive Engineer",
                "icon": "ri-car-line",
                "desc": "Develop and test vehicles and their subsystems."
            },
            {
                "id": "me_5",
                "title": "Manufacturing Engineer",
                "icon": "ri-settings-3-line",
                "desc": "Optimize production processes and factory layouts."
            },
            {
                "id": "me_6",
                "title": "Aerospace Engineer",
                "icon": "ri-flight-takeoff-line",
                "desc": "Design aircraft, spacecraft, and related systems."
            }
        ],
        "Civil": [
            {
                "id": "cv_1",
                "title": "Structural Engineer",
                "icon": "ri-building-line",
                "desc": "Ensure buildings and bridges can withstand environmental forces."
            },
            {
                "id": "cv_2",
                "title": "Urban Planner",
                "icon": "ri-map-pin-line",
                "desc": "Develop plans and programs for land use in communities."
            },
            {
                "id": "cv_3",
                "title": "Construction Manager",
                "icon": "ri-tools-line",
                "desc": "Oversee large-scale construction projects from start to finish."
            },
            {
                "id": "cv_4",
                "title": "Geotechnical Engineer",
                "icon": "ri-earth-line",
                "desc": "Study soil behavior to support foundations and structures."
            },
            {
                "id": "cv_5",
                "title": "Transportation Engineer",
                "icon": "ri-caravan-line",
                "desc": "Design safe and efficient transportation systems."
            },
            {
                "id": "cv_6",
                "title": "Environmental Engineer",
                "icon": "ri-plant-line",
                "desc": "Solve environmental problems like water and air pollution."
            }
        ],
        "Electronics": [
            {
                "id": "ec_1",
                "title": "Embedded Systems Engineer",
                "icon": "ri-cpu-line",
                "desc": "Design microcontrollers and real-time operating systems."
            },
            {
                "id": "ec_2",
                "title": "VLSI Design Engineer",
                "icon": "ri-shape-2-line",
                "desc": "Design very-large-scale integration integrated circuits."
            },
            {
                "id": "ec_3",
                "title": "IoT Developer",
                "icon": "ri-sensor-line",
                "desc": "Connect physical devices to the internet for smart applications."
            },
            {
                "id": "ec_4",
                "title": "Network Engineer",
                "icon": "ri-router-line",
                "desc": "Set up, develop and maintain computer networks."
            },
            {
                "id": "ec_5",
                "title": "Hardware Engineer",
                "icon": "ri-computer-line",
                "desc": "Design and test physical computer components."
            },
            {
                "id": "ec_6",
                "title": "Telecom Engineer",
                "icon": "ri-base-station-line",
                "desc": "Design and install telecommunications equipment."
            }
        ],
        "Cybersecurity": [
            {
                "id": "cy_1",
                "title": "Penetration Tester",
                "icon": "ri-skull-line",
                "desc": "Legally hack into systems to find vulnerabilities (Ethical Hacking)."
            },
            {
                "id": "cy_2",
                "title": "Security Analyst",
                "icon": "ri-shield-check-line",
                "desc": "Monitor networks for security breaches and investigate violations."
            },
            {
                "id": "cy_3",
                "title": "SOC Analyst",
                "icon": "ri-radar-line",
                "desc": "First line of defense monitoring security alerts and incidents."
            },
            {
                "id": "cy_4",
                "title": "Cryptographer",
                "icon": "ri-key-line",
                "desc": "Develop algorithms to encrypt sensitive data."
            },
            {
                "id": "cy_5",
                "title": "Incident Responder",
                "icon": "ri-alarm-warning-line",
                "desc": "Handle the aftermath of security breaches or cyberattacks."
            },
            {
                "id": "cy_6",
                "title": "Security Architect",
                "icon": "ri-shield-star-line",
                "desc": "Design robust security structures to prevent malware attacks."
            }
        ],
        "Default": [
            {
                "id": "df_1",
                "title": "Career Readiness",
                "icon": "ri-briefcase-line",
                "desc": "Soft skills and interview preparation."
            }
        ]
    },

    evalState: {
        isActive: false,
        currentIdx: 0,
        score: 0,
        dept: null,
        stageId: null,
        questions: []
    },

    domainBanks: {
        "cs_1": [
            { q: "What does HTML stand for?", opts: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Markup Language"], a: 0 },
            { q: "Which property is used to change the background color?", opts: ["color", "bgcolor", "background-color", "bg-color"], a: 2 },
            { q: "How do you write 'Hello World' in an alert box?", opts: ["msgBox('Hello World');", "alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');"], a: 3 },
            { q: "Which of the following is not a valid CSS position?", opts: ["static", "absolute", "relative", "dynamic"], a: 3 },
            { q: "How do you add a comment in JavaScript?", opts: ["<!-- This is a comment -->", "// This is a comment", "' This is a comment", "/* This is a comment"], a: 1 },
            { q: "Which CSS property controls the text size?", opts: ["font-style", "text-size", "font-size", "text-style"], a: 2 },
            { q: "What is the Virtual DOM in React?", opts: ["A direct copy of the browser DOM", "A lightweight representation of the real DOM", "A new HTML specification", "A CSS processor"], a: 1 },
            { q: "What is the correct way to link an external CSS file?", opts: ["<link rel='stylesheet' href='style.css'>", "<style src='style.css'>", "<css href='style.css'>", "<stylesheet>style.css</stylesheet>"], a: 0 },
            { q: "Which HTML tag is used to define an internal style sheet?", opts: ["<css>", "<style>", "<script>", "<link>"], a: 1 },
            { q: "In JavaScript, '===' means:", opts: ["Assignment", "Equal to (value only)", "Equal to (value and type)", "Not equal to"], a: 2 }
        ],
        "cs_2": [
            { q: "What does API stand for?", opts: ["Application Programming Interface", "Advanced Program Integration", "Application Process Integration", "Automated Program Interface"], a: 0 },
            { q: "Which HTTP method should be used to create a new resource?", opts: ["GET", "POST", "PUT", "DELETE"], a: 1 },
            { q: "Which of these is a NoSQL database?", opts: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"], a: 2 },
            { q: "Which SQL statement is used to extract data from a database?", opts: ["GET", "EXTRACT", "SELECT", "OPEN"], a: 2 },
            { q: "What is a primary key?", opts: ["A unique identifier for a database record", "The first row in a table", "A password for database access", "A foreign key in another table"], a: 0 },
            { q: "What does REST stand for?", opts: ["Representational State Transfer", "Remote Server Transfer", "Relational State Transfer", "Responsive Server Tech"], a: 0 },
            { q: "Which port is commonly used for HTTPS?", opts: ["80", "443", "22", "8080"], a: 1 },
            { q: "In Node.js, what is 'npm'?", opts: ["Node Project Manager", "Node Package Manager", "New Program Module", "Network Protocol Manager"], a: 1 },
            { q: "Which SQL clause is used to filter records?", opts: ["FILTER", "WHERE", "ORDER BY", "HAVING"], a: 1 },
            { q: "Which structure uses FIFO (First In First Out)?", opts: ["Stack", "Tree", "Queue", "Graph"], a: 2 }
        ],
        "cs_3": [
            { q: "What does the 'M' in MERN stack stand for?", opts: ["MySQL", "MongoDB", "MariaDB", "Memcached"], a: 1 },
            { q: "What is a major benefit of using GraphQL over REST?", opts: ["It is always faster", "It uses XML", "Clients can request exactly what they need", "It requires no database"], a: 2 },
            { q: "What is the purpose of JWT?", opts: ["Styling components", "Securely transmitting information between parties", "Querying a database", "Containerizing apps"], a: 1 },
            { q: "In a full stack app, where should secret API keys be stored?", opts: ["In the React components", "In the browser local storage", "In environment variables on the backend", "In the public HTML file"], a: 2 },
            { q: "What is CORS?", opts: ["A database management system", "Cross-Origin Resource Sharing", "Cascading Object Relational System", "A frontend framework"], a: 1 },
            { q: "What is Redis typically used for?", opts: ["Primary data storage", "Caching and message brokering", "Frontend rendering", "Code compilation"], a: 1 },
            { q: "What does SSR stand for in Next.js?", opts: ["Static Site Rendering", "Server-Side Rendering", "Simple Screen Rendering", "Secure State Routing"], a: 1 },
            { q: "How do you handle state management across a large React app?", opts: ["Pass props down 10 levels", "Use Context API or Redux", "Use global JavaScript variables", "Store everything in the database"], a: 1 },
            { q: "What is the event loop in Node.js?", opts: ["A loop that reads files", "The mechanism that handles asynchronous callbacks", "A 'for' loop in the core library", "A tool for UI animations"], a: 1 },
            { q: "What is a microservice architecture?", opts: ["A tiny frontend app", "A monolithic backend", "An app structured as a collection of loosely coupled services", "A single massive database"], a: 2 }
        ],
        "cs_4": [
            { q: "What is AWS EC2?", opts: ["A database", "A virtual server in the cloud", "A load balancer", "A CDN"], a: 1 },
            { q: "What does S3 stand for?", opts: ["Simple Storage Service", "Secure Server System", "Static Site Storage", "System Security Service"], a: 0 },
            { q: "Which of the following is a PaaS?", opts: ["AWS EC2", "Heroku", "On-premise Server", "AWS VPC"], a: 1 },
            { q: "What is Serverless computing?", opts: ["No servers are used", "Cloud provider dynamically manages the allocation and provisioning of servers", "Using only local machines", "A type of database"], a: 1 },
            { q: "What is a VPC?", opts: ["Virtual Private Cloud", "Visual Public Computer", "Virtual Process Controller", "Virtual Private Connection"], a: 0 },
            { q: "What is Terraform used for?", opts: ["Frontend styling", "Infrastructure as Code", "Database querying", "Containerization"], a: 1 },
            { q: "Which service provides DNS in AWS?", opts: ["Route 53", "CloudFront", "EC2", "S3"], a: 0 },
            { q: "What does IAM stand for?", opts: ["Identity and Access Management", "Internal Authorization Model", "Integrated Access Matrix", "Internet Assigned Metrics"], a: 0 },
            { q: "What is Auto Scaling?", opts: ["Automatically increasing disk size", "Automatically adjusting the number of compute instances", "Auto-formatting code", "A database feature"], a: 1 },
            { q: "What is CloudFront?", opts: ["A CDN service", "A compute instance", "A NoSQL database", "A version control system"], a: 0 }
        ],
        "cs_5": [
            { q: "What is Kubernetes?", opts: ["A web browser", "An open-source container orchestration system", "A database management system", "A programming language"], a: 1 },
            { q: "What is a Docker image?", opts: ["A picture of a ship", "A lightweight, standalone, executable package of software", "A virtual machine", "A git repository"], a: 1 },
            { q: "What does CI/CD stand for?", opts: ["Continuous Integration / Continuous Deployment", "Code Integration / Code Deployment", "Central Integration / Central Delivery", "Constant Improvement / Constant Delivery"], a: 0 },
            { q: "What is Jenkins?", opts: ["A cloud provider", "An open source automation server", "A styling framework", "A text editor"], a: 1 },
            { q: "What is Ansible primarily used for?", opts: ["Configuration management and application-deployment", "Graphic design", "Frontend development", "Database indexing"], a: 0 },
            { q: "What is a Pod in Kubernetes?", opts: ["A container", "The smallest and simplest Kubernetes object", "A type of network", "A storage volume"], a: 1 },
            { q: "What does Infrastructure as Code mean?", opts: ["Writing servers in C++", "Managing and provisioning computer data centers through machine-readable definition files", "Compiling code to assembly", "A database structure"], a: 1 },
            { q: "What is Prometheus used for?", opts: ["Monitoring and alerting", "Container orchestration", "Version control", "Load balancing"], a: 0 },
            { q: "Which tool is commonly used for log management?", opts: ["ELK Stack", "React", "Docker", "Git"], a: 0 },
            { q: "What is a blue-green deployment?", opts: ["A CSS theme", "A technique that reduces downtime and risk by running two identical production environments", "A type of database replication", "A git branching strategy"], a: 1 }
        ],
        "cs_6": [
            { q: "Which language is primarily used for Android development?", opts: ["Swift", "Kotlin", "Ruby", "PHP"], a: 1 },
            { q: "Which language is primarily used for iOS development?", opts: ["Java", "Swift", "C#", "Python"], a: 1 },
            { q: "What is Flutter?", opts: ["A bird", "A UI toolkit for building natively compiled applications for mobile, web, and desktop from a single codebase", "A database", "A backend framework"], a: 1 },
            { q: "What does APK stand for?", opts: ["Android Package Kit", "Apple Programming Kit", "Application Process Key", "Advanced Programming Kernel"], a: 0 },
            { q: "What is React Native?", opts: ["A framework for building native apps using React", "A web browser", "A database system", "A backend server"], a: 0 },
            { q: "What is the equivalent of a View in iOS?", opts: ["Activity", "UIView", "Fragment", "Layout"], a: 1 },
            { q: "What is an Activity in Android?", opts: ["A background service", "A single, focused thing that the user can do", "A database table", "A network request"], a: 1 },
            { q: "What does Xcode do?", opts: ["It's an IDE for macOS containing a suite of software development tools", "It plays videos", "It manages databases", "It's an Android emulator"], a: 0 },
            { q: "What is a manifest file in Android?", opts: ["A file containing the app's styling", "A file describing essential information about the app to the Android build tools", "A database schema", "A list of users"], a: 1 },
            { q: "What is Core Data?", opts: ["An Apple framework for managing the model layer objects in an application", "An Android database", "A web API", "A testing tool"], a: 0 }
        ],
        "cs_7": [
            { q: "What is Pandas?", opts: ["An animal", "A fast, powerful, flexible and easy to use open source data analysis and manipulation tool", "A database", "A web framework"], a: 1 },
            { q: "Which language is most commonly used for Data Analysis?", opts: ["Java", "Python", "C++", "Ruby"], a: 1 },
            { q: "What is a DataFrame?", opts: ["A 2-dimensional labeled data structure with columns of potentially different types", "A type of picture frame", "A network protocol", "A CSS layout"], a: 0 },
            { q: "What is SQL used for in Data Analysis?", opts: ["Styling web pages", "Communicating with a database", "Building mobile apps", "Containerizing apps"], a: 1 },
            { q: "What is Tableau?", opts: ["A programming language", "A visual analytics engine that makes it easier to create interactive visual analytics", "A database", "An operating system"], a: 1 },
            { q: "What is a primary key?", opts: ["A unique identifier for a record in a database table", "A password", "The first column in a spreadsheet", "A physical key"], a: 0 },
            { q: "What is Data Cleaning?", opts: ["Washing a hard drive", "The process of fixing or removing incorrect, corrupted, incorrectly formatted, duplicate, or incomplete data within a dataset", "Deleting a database", "Encrypting data"], a: 1 },
            { q: "What is a Null value?", opts: ["Zero", "A missing or undefined value", "An empty string", "Infinity"], a: 1 },
            { q: "Which tool is commonly used for creating notebooks?", opts: ["Notepad", "Jupyter", "Word", "Excel"], a: 1 },
            { q: "What does CSV stand for?", opts: ["Comma Separated Values", "Computer System Variables", "Cascading Style Values", "Centralized System Validator"], a: 0 }
        ],
        "cs_8": [
            { q: "What is Machine Learning?", opts: ["A subset of AI that provides systems the ability to automatically learn and improve from experience", "A type of robot", "A database query", "A web development framework"], a: 0 },
            { q: "What is Scikit-Learn?", opts: ["A machine learning library for Python", "A database", "A frontend framework", "An operating system"], a: 0 },
            { q: "What is the difference between supervised and unsupervised learning?", opts: ["Supervised uses labeled data, unsupervised uses unlabeled data", "Supervised is for kids, unsupervised is for adults", "Supervised is fast, unsupervised is slow", "There is no difference"], a: 0 },
            { q: "What is a neural network?", opts: ["A social media platform", "A series of algorithms that endeavors to recognize underlying relationships in a set of data through a process that mimics the way the human brain operates", "A type of database", "A network cable"], a: 1 },
            { q: "What is overfitting?", opts: ["When clothes are too tight", "When a model learns the detail and noise in the training data to the extent that it negatively impacts the performance of the model on new data", "When a database is full", "When an app crashes"], a: 1 },
            { q: "What is a feature in data science?", opts: ["A bug", "An individual measurable property or characteristic of a phenomenon being observed", "A UI component", "A software update"], a: 1 },
            { q: "What is cross-validation?", opts: ["A technique for evaluating ML models by training several ML models on subsets of the available input data", "A way to check passwords", "A database join", "A CSS layout technique"], a: 0 },
            { q: "What does RMSE stand for?", opts: ["Root Mean Square Error", "Random Matrix System Evaluator", "Real Machine State Estimator", "Root Matrix Square Error"], a: 0 },
            { q: "What is PCA?", opts: ["Principal Component Analysis", "Primary Computer Architecture", "Private Cloud Access", "Public Certificate Authority"], a: 0 },
            { q: "Which library is used for deep learning?", opts: ["Pandas", "TensorFlow", "React", "Express"], a: 1 }
        ],
        "cs_9": [
            { q: "What is an epoch in deep learning?", opts: ["A point in time", "One complete presentation of the data set to be learned to a learning machine", "A type of layer", "A database transaction"], a: 1 },
            { q: "What is a loss function?", opts: ["A function that deletes data", "A method of evaluating how well your algorithm models your dataset", "A function that returns null", "A type of network error"], a: 1 },
            { q: "What is gradient descent?", opts: ["An optimization algorithm used to minimize some function by iteratively moving in the direction of steepest descent", "A way to sort data", "A database index", "A UI animation"], a: 0 },
            { q: "What is an activation function?", opts: ["A function that starts the computer", "A function that determines the output of a neural network node", "A database trigger", "A network protocol"], a: 1 },
            { q: "What is a Convolutional Neural Network (CNN) primarily used for?", opts: ["Text processing", "Image and video recognition", "Database querying", "Audio generation"], a: 1 },
            { q: "What is a Recurrent Neural Network (RNN) primarily used for?", opts: ["Sequential data like text or time series", "Image processing", "Web scraping", "Styling web pages"], a: 0 },
            { q: "What is a hyperparameter?", opts: ["A parameter whose value is set before the learning process begins", "A very fast parameter", "A parameter learned during training", "A database configuration"], a: 0 },
            { q: "What is dropout?", opts: ["Quitting school", "A regularization technique for reducing overfitting in neural networks", "A database deletion", "A network disconnection"], a: 1 },
            { q: "What is PyTorch?", opts: ["A flaming torch", "An open source machine learning library", "A web framework", "A database"], a: 1 },
            { q: "What is Transfer Learning?", opts: ["Moving schools", "A research problem in machine learning that focuses on storing knowledge gained while solving one problem and applying it to a different but related problem", "Copying data", "A network protocol"], a: 1 }
        ],
        "cs_31": [
            { q: "What is Penetration Testing?", opts: ["Testing a pen", "An authorized simulated cyberattack on a computer system, performed to evaluate the security of the system", "A type of software test", "A database query"], a: 1 },
            { q: "What is a Zero-Day Vulnerability?", opts: ["A vulnerability discovered on a Sunday", "A computer-software vulnerability that is unknown to those who should be interested in mitigating the vulnerability", "A bug that takes zero days to fix", "A feature"], a: 1 },
            { q: "What is Nmap used for?", opts: ["Drawing maps", "Network discovery and security auditing", "Editing text", "Compiling code"], a: 1 },
            { q: "What is a SQL Injection?", opts: ["A medical procedure", "A code injection technique used to attack data-driven applications", "A type of database index", "A fast query"], a: 1 },
            { q: "What is Cross-Site Scripting (XSS)?", opts: ["A type of computer vulnerability typically found in web applications", "A way to link CSS files", "A database join", "A styling technique"], a: 0 },
            { q: "What is Phishing?", opts: ["Catching fish", "The fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity", "A network protocol", "A type of malware"], a: 1 },
            { q: "What is a firewall?", opts: ["A wall on fire", "A network security system that monitors and controls incoming and outgoing network traffic", "A type of database", "A web browser"], a: 1 },
            { q: "What is Metasploit?", opts: ["A computer game", "A penetration testing framework that makes hacking simple", "A database", "A frontend framework"], a: 1 },
            { q: "What does DoS stand for?", opts: ["Disk Operating System", "Denial of Service", "Data Output Stream", "Domain of Security"], a: 1 },
            { q: "What is Social Engineering?", opts: ["Building societies", "Psychological manipulation of people into performing actions or divulging confidential information", "A social media platform", "A type of network architecture"], a: 1 }
        ],
        "default": [
            { q: "Which of the following is not a primitive type in JavaScript?", opts: ["String", "Number", "Object", "Boolean"], a: 2 },
            { q: "What does CSS stand for?", opts: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], a: 0 },
            { q: "What is the time complexity of binary search?", opts: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], a: 1 },
            { q: "Which HTTP method should be used to create a new resource?", opts: ["GET", "POST", "PUT", "DELETE"], a: 1 },
            { q: "What does API stand for?", opts: ["Application Programming Interface", "Advanced Program Integration", "Application Process Integration", "Automated Program Interface"], a: 0 },
            { q: "Which data structure uses LIFO (Last In First Out)?", opts: ["Queue", "Tree", "Graph", "Stack"], a: 3 },
            { q: "In Python, which keyword is used to define a function?", opts: ["function", "def", "fun", "define"], a: 1 },
            { q: "What is the default port for HTTP?", opts: ["443", "80", "22", "8080"], a: 1 },
            { q: "Which symbol is used for single-line comments in JavaScript?", opts: ["//", "<!--", "#", "/*"], a: 0 },
            { q: "What does CI/CD stand for?", opts: ["Code Integration / Code Deployment", "Continuous Integration / Continuous Deployment", "Constant Improvement / Constant Delivery", "Centralized Integration / Centralized Deployment"], a: 1 }
        ]
    },

    stageBanks: {
        "1": [ // Fundamentals
            { q: "What is a variable?", opts: ["A reserved memory location to store values", "A type of loop", "A function", "A network protocol"], a: 0 },
            { q: "What is an array?", opts: ["A single variable", "A collection of items stored at contiguous memory locations", "A type of database", "A CSS framework"], a: 1 },
            { q: "Which of these is a loop construct?", opts: ["if", "switch", "for", "class"], a: 2 },
            { q: "What does 'instantiation' mean in OOP?", opts: ["Deleting a class", "Creating an object from a class", "Modifying a variable", "Closing a file"], a: 1 },
            { q: "What is the purpose of a compiler?", opts: ["To write code", "To translate source code into machine code", "To design UI", "To manage databases"], a: 1 },
            { q: "Which of these is a boolean value?", opts: ["1", "'true'", "true", "0"], a: 2 },
            { q: "What does IDE stand for?", opts: ["Integrated Development Environment", "Internal Design Engine", "Internet Data Explorer", "Interactive Debugging Environment"], a: 0 },
            { q: "What is a string?", opts: ["A sequence of characters", "A numerical value", "A true/false statement", "A database table"], a: 0 },
            { q: "What is a function?", opts: ["A block of organized, reusable code", "A hardware component", "A styling sheet", "A network request"], a: 0 },
            { q: "What is syntax?", opts: ["A semantic error", "The set of rules that defines the combinations of symbols in a language", "A type of memory", "A build tool"], a: 1 }
        ],
        "2": [ // Core Tools
            { q: "What is Git?", opts: ["A programming language", "A version control system", "A web browser", "A database"], a: 1 },
            { q: "What is the primary function of Docker?", opts: ["Database indexing", "Containerization", "Frontend routing", "Image editing"], a: 1 },
            { q: "Which command is used to save changes in Git?", opts: ["git push", "git save", "git commit", "git add"], a: 2 },
            { q: "What is Postman commonly used for?", opts: ["Writing CSS", "API testing", "Database modeling", "Video editing"], a: 1 },
            { q: "What does 'npm install' do?", opts: ["Installs Node.js", "Downloads project dependencies", "Starts the server", "Deploys to production"], a: 1 },
            { q: "What is a linter?", opts: ["A tool that analyzes code for potential errors", "A compiler", "A database index", "A web server"], a: 0 },
            { q: "What is the purpose of Webpack?", opts: ["Database management", "Module bundling", "API testing", "Version control"], a: 1 },
            { q: "What is JSON used for?", opts: ["Styling pages", "Data interchange", "Compiling code", "Running servers"], a: 1 },
            { q: "Which of these is an IDE?", opts: ["Chrome", "VS Code", "Git", "React"], a: 1 },
            { q: "What does 'git clone' do?", opts: ["Copies a repository to your local machine", "Creates a new branch", "Deletes a repository", "Pushes changes to remote"], a: 0 }
        ],
        "3": [ // Advanced Labs
            { q: "What is an index in a database used for?", opts: ["To speed up data retrieval", "To encrypt data", "To join tables automatically", "To delete data faster"], a: 0 },
            { q: "What is a memory leak?", opts: ["Data theft", "When a program fails to release discarded memory", "A broken hard drive", "A slow network connection"], a: 1 },
            { q: "What is Big O notation used for?", opts: ["Styling elements", "Describing algorithm performance/complexity", "Naming variables", "Routing requests"], a: 1 },
            { q: "What is a race condition?", opts: ["A fast network", "When system behavior depends on sequence/timing of uncontrollable events", "A loop optimization", "A UI glitch"], a: 1 },
            { q: "What is load balancing?", opts: ["Distributing network traffic across multiple servers", "Optimizing CSS files", "Balancing a binary tree", "Deleting old data"], a: 0 },
            { q: "What is caching?", opts: ["Storing data in a temporary storage area for fast access", "Deleting unused code", "Encrypting passwords", "Compiling source code"], a: 0 },
            { q: "What is a dead lock?", opts: ["A locked file", "When two or more processes are unable to proceed because each is waiting for the other", "A secure database", "A frozen UI"], a: 1 },
            { q: "What is asynchronous programming?", opts: ["Running tasks one by one", "A technique that enables your program to start a potentially long-running task and still be responsive", "Writing code without sync", "A type of database"], a: 1 },
            { q: "What is a microservice architecture?", opts: ["A tiny frontend app", "A monolithic backend", "An app structured as a collection of loosely coupled services", "A single massive database"], a: 2 },
            { q: "What is continuous integration?", opts: ["A math concept", "The practice of merging all developer working copies to a shared mainline several times a day", "A UI design pattern", "A type of loop"], a: 1 }
        ],
        "4": [ // Job Prep
            { q: "What is the STAR method used for?", opts: ["Coding algorithms", "Structuring answers to behavioral interview questions", "Designing databases", "Deploying servers"], a: 1 },
            { q: "What should be at the top of your resume?", opts: ["Hobbies", "References", "Contact Information", "High School"], a: 2 },
            { q: "In a system design interview, what is the first step?", opts: ["Write code", "Understand the requirements and constraints", "Design the database schema", "Deploy the app"], a: 1 },
            { q: "What is a whiteboard interview?", opts: ["Drawing UI designs", "Solving algorithmic problems on a whiteboard without an IDE", "A meeting about office supplies", "A brainstorming session"], a: 1 },
            { q: "Why do interviewers ask 'Tell me about yourself'?", opts: ["To waste time", "To get a brief professional summary and understand your background", "To hear your life story", "To check your communication skills only"], a: 1 },
            { q: "What is a 'mock interview'?", opts: ["A real interview", "A practice interview", "A group interview", "A technical test"], a: 1 },
            { q: "What should you do if you don't know the answer to a technical question?", opts: ["Make something up", "Admit you don't know but explain how you would find out or talk through your thought process", "Stay silent", "End the interview"], a: 1 },
            { q: "What is a 'take-home assignment'?", opts: ["Homework from school", "A coding challenge to complete on your own time during the interview process", "A contract to sign", "A logic puzzle"], a: 1 },
            { q: "Why is a portfolio important?", opts: ["It shows your age", "It provides tangible proof of your skills and projects", "It is required by law", "It replaces a resume"], a: 1 },
            { q: "What is 'cultural fit'?", opts: ["Knowing multiple languages", "How well your values and behaviors align with the company's core values", "Your fashion sense", "Your geographical location"], a: 1 }
        ]
    },

    generateStepQuiz: function (dept, stageId) {
        // Pick domain bank
        const domainBank = this.domainBanks[dept] ? this.domainBanks[dept] : this.domainBanks['default'];
        
        // Pick stage bank based on last character of stageId (e.g., cs_1_2 -> 2)
        const stageNum = stageId.split('_').pop();
        const stageBank = this.stageBanks[stageNum] ? this.stageBanks[stageNum] : this.stageBanks['1'];

        // Shuffle domain bank and pick 7
        let dPool = [...domainBank];
        for (let i = dPool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [dPool[i], dPool[j]] = [dPool[j], dPool[i]];
        }
        
        // Shuffle stage bank and pick 8
        let sPool = [...stageBank];
        for (let i = sPool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [sPool[i], sPool[j]] = [sPool[j], sPool[i]];
        }

        // Combine and shuffle the 15 questions
        let finalQuestions = dPool.slice(0, 7).concat(sPool.slice(0, 8));
        for (let i = finalQuestions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [finalQuestions[i], finalQuestions[j]] = [finalQuestions[j], finalQuestions[i]];
        }

        return finalQuestions;
    },

    roadmapsData: {
        "cs_1": [
            {
                "id": "cs_1_1",
                "title": "Web Fundamentals: HTML, CSS & JavaScript",
                "description": "Build a rock-solid foundation in HTML5 semantics, CSS Grid/Flexbox layouts, and core JavaScript (ES6+). These are non-negotiable for any frontend engineer.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Frontend Developer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "React Advanced Patterns",
                        "url": "https://react.dev/learn"
                    },
                    {
                        "title": "Frontend System Design",
                        "url": "https://www.greatfrontend.com/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "React Advanced Patterns Advanced Labs",
                        "url": "https://react.dev/learn"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cs_2": [
            {
                "id": "cs_2_1",
                "title": "Introduction to Backend Developer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Backend Developer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Backend Developer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Designing Data-Intensive Applications",
                        "url": "https://dataintensive.net/"
                    },
                    {
                        "title": "CMU 15-445: Database Systems",
                        "url": "https://15445.courses.cs.cmu.edu/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Designing Data-Intensive Applications Advanced Labs",
                        "url": "https://dataintensive.net/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cs_3": [
            {
                "id": "cs_3_1",
                "title": "Introduction to Full Stack Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Full Stack Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Full Stack Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Fullstack Open",
                        "url": "https://fullstackopen.com/en/"
                    },
                    {
                        "title": "Microservices Architecture",
                        "url": "https://microservices.io/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Fullstack Open Advanced Labs",
                        "url": "https://fullstackopen.com/en/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cs_4": [
            {
                "id": "cs_4_1",
                "title": "Introduction to Cloud Architect",
                "description": "Master the fundamental concepts and prerequisites for becoming a Cloud Architect. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Cloud Architect?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "AWS Certified Solutions Architect",
                        "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
                    },
                    {
                        "title": "Kubernetes The Hard Way",
                        "url": "https://github.com/kelseyhightower/kubernetes-the-hard-way"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "AWS Certified Solutions Architect Advanced Labs",
                        "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cs_5": [
            {
                "id": "cs_5_1",
                "title": "Introduction to DevOps Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a DevOps Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a DevOps Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Terraform Official Tutorials",
                        "url": "https://developer.hashicorp.com/terraform/tutorials"
                    },
                    {
                        "title": "GitHub Actions CI/CD",
                        "url": "https://docs.github.com/en/actions"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Terraform Official Tutorials Advanced Labs",
                        "url": "https://developer.hashicorp.com/terraform/tutorials"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cs_6": [
            {
                "id": "cs_6_1",
                "title": "Introduction to Mobile App Developer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Mobile App Developer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.006: Introduction to Algorithms",
                        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                    },
                    {
                        "title": "Stanford CS106B: Programming Abstractions",
                        "url": "https://web.stanford.edu/class/cs106b/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Mobile App Developer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS193P: iOS Application Development",
                        "url": "https://cs193p.sites.stanford.edu/"
                    },
                    {
                        "title": "Android Developer Guides",
                        "url": "https://developer.android.com/guide"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cs_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS193P: iOS Application Development Advanced Labs",
                        "url": "https://cs193p.sites.stanford.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cs_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "LeetCode: Blind 75",
                        "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
                    },
                    {
                        "title": "System Design Primer",
                        "url": "https://github.com/donnemartin/system-design-primer"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_1": [
            {
                "id": "is_1_1",
                "title": "Introduction to Data Analyst",
                "description": "Master the fundamental concepts and prerequisites for becoming a Data Analyst. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Data Analyst?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Google Data Analytics Certificate",
                        "url": "https://grow.google/certificates/data-analytics/"
                    },
                    {
                        "title": "Advanced SQL Profiling",
                        "url": "https://mode.com/sql-tutorial/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Google Data Analytics Certificate Advanced Labs",
                        "url": "https://grow.google/certificates/data-analytics/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_2": [
            {
                "id": "is_2_1",
                "title": "Introduction to Data Scientist",
                "description": "Master the fundamental concepts and prerequisites for becoming a Data Scientist. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Data Scientist?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS229: Machine Learning",
                        "url": "https://cs229.stanford.edu/"
                    },
                    {
                        "title": "Fast.ai Practical Deep Learning",
                        "url": "https://course.fast.ai/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS229: Machine Learning Advanced Labs",
                        "url": "https://cs229.stanford.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_3": [
            {
                "id": "is_3_1",
                "title": "Introduction to Machine Learning Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Machine Learning Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Machine Learning Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS231n: CNNs for Visual Recognition",
                        "url": "http://cs231n.stanford.edu/"
                    },
                    {
                        "title": "Hugging Face Transformers",
                        "url": "https://huggingface.co/course/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS231n: CNNs for Visual Recognition Advanced Labs",
                        "url": "http://cs231n.stanford.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_4": [
            {
                "id": "is_4_1",
                "title": "Introduction to Database Administrator",
                "description": "Master the fundamental concepts and prerequisites for becoming a Database Administrator. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Database Administrator?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Berkeley CS186: Database Systems",
                        "url": "https://cs186berkeley.net/"
                    },
                    {
                        "title": "PostgreSQL Advanced Performance",
                        "url": "https://www.postgresql.org/docs/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Berkeley CS186: Database Systems Advanced Labs",
                        "url": "https://cs186berkeley.net/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_5": [
            {
                "id": "is_5_1",
                "title": "Introduction to BI Developer",
                "description": "Master the fundamental concepts and prerequisites for becoming a BI Developer. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a BI Developer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "UW Data Visualization",
                        "url": "https://csep512.cs.washington.edu/"
                    },
                    {
                        "title": "Tableau Advanced Training",
                        "url": "https://www.tableau.com/learn/training"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "UW Data Visualization Advanced Labs",
                        "url": "https://csep512.cs.washington.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "is_6": [
            {
                "id": "is_6_1",
                "title": "Introduction to Big Data Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Big Data Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "Berkeley Data 8: Foundations of Data Science",
                        "url": "http://data8.org/"
                    },
                    {
                        "title": "MIT 15.071: The Analytics Edge",
                        "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Big Data Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Apache Spark Documentation",
                        "url": "https://spark.apache.org/docs/latest/"
                    },
                    {
                        "title": "Confluent Kafka Tutorials",
                        "url": "https://developer.confluent.io/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "is_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Apache Spark Documentation Advanced Labs",
                        "url": "https://spark.apache.org/docs/latest/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "is_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Kaggle Competitions",
                        "url": "https://www.kaggle.com/competitions"
                    },
                    {
                        "title": "Towards Data Science Interview Guide",
                        "url": "https://towardsdatascience.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_1": [
            {
                "id": "me_1_1",
                "title": "Introduction to CAD Designer",
                "description": "Master the fundamental concepts and prerequisites for becoming a CAD Designer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a CAD Designer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "SolidWorks Tutorials",
                        "url": "https://my.solidworks.com/training"
                    },
                    {
                        "title": "AutoCAD Official Training",
                        "url": "https://www.autodesk.com/training"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "SolidWorks Tutorials Advanced Labs",
                        "url": "https://my.solidworks.com/training"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_2": [
            {
                "id": "me_2_1",
                "title": "Introduction to HVAC Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a HVAC Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a HVAC Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 2.42: General Thermodynamics",
                        "url": "https://ocw.mit.edu/courses/2-42-general-thermodynamics-fall-2008/"
                    },
                    {
                        "title": "ASHRAE HVAC Standards",
                        "url": "https://www.ashrae.org/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 2.42: General Thermodynamics Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/2-42-general-thermodynamics-fall-2008/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_3": [
            {
                "id": "me_3_1",
                "title": "Introduction to Robotics Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Robotics Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Robotics Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS223A: Introduction to Robotics",
                        "url": "https://see.stanford.edu/Course/CS223A"
                    },
                    {
                        "title": "ROS2 Documentation",
                        "url": "https://docs.ros.org/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS223A: Introduction to Robotics Advanced Labs",
                        "url": "https://see.stanford.edu/Course/CS223A"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_4": [
            {
                "id": "me_4_1",
                "title": "Introduction to Automotive Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Automotive Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Automotive Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Chalmers: Autonomous Vehicles",
                        "url": "https://www.edx.org/course/introduction-to-autonomous-vehicles"
                    },
                    {
                        "title": "NPTEL: Vehicle Dynamics",
                        "url": "https://nptel.ac.in/courses/107106080"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Chalmers: Autonomous Vehicles Advanced Labs",
                        "url": "https://www.edx.org/course/introduction-to-autonomous-vehicles"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_5": [
            {
                "id": "me_5_1",
                "title": "Introduction to Manufacturing Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Manufacturing Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Manufacturing Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 2.810: Manufacturing Processes",
                        "url": "https://ocw.mit.edu/courses/2-810-manufacturing-processes-and-systems-fall-2016/"
                    },
                    {
                        "title": "Six Sigma Lean Certification",
                        "url": "https://www.asq.org/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 2.810: Manufacturing Processes Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/2-810-manufacturing-processes-and-systems-fall-2016/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "me_6": [
            {
                "id": "me_6_1",
                "title": "Introduction to Aerospace Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Aerospace Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 2.001: Mechanics & Materials",
                        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
                    },
                    {
                        "title": "NPTEL: Engineering Mechanics",
                        "url": "https://nptel.ac.in/courses/112103109"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Aerospace Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 16.00: Aerospace Engineering",
                        "url": "https://ocw.mit.edu/courses/16-00-introduction-to-aerospace-engineering-and-design-spring-2003/"
                    },
                    {
                        "title": "Stanford AA222: Design Optimization",
                        "url": "https://aa222.stanford.edu/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "me_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 16.00: Aerospace Engineering Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/16-00-introduction-to-aerospace-engineering-and-design-spring-2003/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "me_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASME Engineering Network",
                        "url": "https://www.asme.org/"
                    },
                    {
                        "title": "Mechanical Engineering Technical Interview Prep",
                        "url": "https://www.engineering.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_1": [
            {
                "id": "cv_1_1",
                "title": "Introduction to Structural Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Structural Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Structural Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "NPTEL: Structural Dynamics",
                        "url": "https://nptel.ac.in/courses/105101006"
                    },
                    {
                        "title": "ETABS & SAP2000 Tutorials",
                        "url": "https://www.csiamerica.com/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "NPTEL: Structural Dynamics Advanced Labs",
                        "url": "https://nptel.ac.in/courses/105101006"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_2": [
            {
                "id": "cv_2_1",
                "title": "Introduction to Urban Planner",
                "description": "Master the fundamental concepts and prerequisites for becoming a Urban Planner. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Urban Planner?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 11.205: Spatial Analysis",
                        "url": "https://ocw.mit.edu/courses/11-205-introduction-to-spatial-analysis-fall-2019/"
                    },
                    {
                        "title": "ArcGIS Advanced Training",
                        "url": "https://www.esri.com/training/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 11.205: Spatial Analysis Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/11-205-introduction-to-spatial-analysis-fall-2019/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_3": [
            {
                "id": "cv_3_1",
                "title": "Introduction to Construction Manager",
                "description": "Master the fundamental concepts and prerequisites for becoming a Construction Manager. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Construction Manager?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 1.040: Project Management",
                        "url": "https://ocw.mit.edu/courses/1-040-project-management-spring-2004/"
                    },
                    {
                        "title": "Primavera P6 Tutorials",
                        "url": "https://www.oracle.com/industries/construction-engineering/primavera-p6/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 1.040: Project Management Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/1-040-project-management-spring-2004/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_4": [
            {
                "id": "cv_4_1",
                "title": "Introduction to Geotechnical Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Geotechnical Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Geotechnical Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 1.361: Advanced Soil Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-361-advanced-soil-mechanics-fall-2004/"
                    },
                    {
                        "title": "GeoStudio Training",
                        "url": "https://www.geoslope.com/learning"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 1.361: Advanced Soil Mechanics Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/1-361-advanced-soil-mechanics-fall-2004/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_5": [
            {
                "id": "cv_5_1",
                "title": "Introduction to Transportation Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Transportation Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Transportation Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 1.221: Transportation Systems",
                        "url": "https://ocw.mit.edu/courses/1-221j-transportation-systems-analysis-demand-and-economics-fall-2008/"
                    },
                    {
                        "title": "PTV Vissim Simulation",
                        "url": "https://www.ptvgroup.com/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 1.221: Transportation Systems Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/1-221j-transportation-systems-analysis-demand-and-economics-fall-2008/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cv_6": [
            {
                "id": "cv_6_1",
                "title": "Introduction to Environmental Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Environmental Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 1.050: Solid Mechanics",
                        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
                    },
                    {
                        "title": "NPTEL: Civil Engineering Fundamentals",
                        "url": "https://nptel.ac.in/courses/105105104"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Environmental Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CEE 270: Movement of Fate",
                        "url": "https://cee.stanford.edu/"
                    },
                    {
                        "title": "EPA Water Quality Modeling",
                        "url": "https://www.epa.gov/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cv_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CEE 270: Movement of Fate Advanced Labs",
                        "url": "https://cee.stanford.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cv_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "ASCE Career Resources",
                        "url": "https://www.asce.org/careers"
                    },
                    {
                        "title": "Civil Engineering Certification Boards",
                        "url": "https://www.nspe.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_1": [
            {
                "id": "ec_1_1",
                "title": "Introduction to Embedded Systems Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Embedded Systems Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Embedded Systems Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "UT Austin: Embedded Systems",
                        "url": "https://edx.org/course/embedded-systems-shape-the-world-microcontroller-i"
                    },
                    {
                        "title": "ARM Cortex-M Programming",
                        "url": "https://developer.arm.com/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "UT Austin: Embedded Systems Advanced Labs",
                        "url": "https://edx.org/course/embedded-systems-shape-the-world-microcontroller-i"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_2": [
            {
                "id": "ec_2_1",
                "title": "Introduction to VLSI Design Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a VLSI Design Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a VLSI Design Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 6.374: Digital Integrated Circuits",
                        "url": "https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/"
                    },
                    {
                        "title": "Verilog & VHDL Modeling",
                        "url": "https://nptel.ac.in/courses/117108040"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 6.374: Digital Integrated Circuits Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_3": [
            {
                "id": "ec_3_1",
                "title": "Introduction to IoT Developer",
                "description": "Master the fundamental concepts and prerequisites for becoming a IoT Developer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a IoT Developer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford EE285: Embedded Systems",
                        "url": "https://ee285.stanford.edu/"
                    },
                    {
                        "title": "AWS IoT Core Masterclass",
                        "url": "https://aws.amazon.com/iot-core/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford EE285: Embedded Systems Advanced Labs",
                        "url": "https://ee285.stanford.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_4": [
            {
                "id": "ec_4_1",
                "title": "Introduction to Network Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Network Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Network Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS144: Computer Networking",
                        "url": "https://cs144.github.io/"
                    },
                    {
                        "title": "Cisco CCNA/CCNP Training",
                        "url": "https://www.cisco.com/c/en/us/training-events/training-certifications.html"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS144: Computer Networking Advanced Labs",
                        "url": "https://cs144.github.io/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_5": [
            {
                "id": "ec_5_1",
                "title": "Introduction to Hardware Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Hardware Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Hardware Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 6.004: Computation Structures",
                        "url": "https://6004.mit.edu/"
                    },
                    {
                        "title": "Altium Designer PCB Routing",
                        "url": "https://www.altium.com/training"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 6.004: Computation Structures Advanced Labs",
                        "url": "https://6004.mit.edu/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "ec_6": [
            {
                "id": "ec_6_1",
                "title": "Introduction to Telecom Engineer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Telecom Engineer. Start with foundational courses.",
                "links": [
                    {
                        "title": "MIT 6.002: Circuits and Electronics",
                        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
                    },
                    {
                        "title": "NPTEL: Basic Electronics",
                        "url": "https://nptel.ac.in/courses/117103063"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Telecom Engineer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 6.450: Digital Communications",
                        "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
                    },
                    {
                        "title": "5G Architecture Deep Dive",
                        "url": "https://www.coursera.org/learn/5g-architecture"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "ec_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 6.450: Digital Communications Advanced Labs",
                        "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "ec_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "IEEE Career Center",
                        "url": "https://careers.ieee.org/"
                    },
                    {
                        "title": "Hardware/Electronics Interview Prep",
                        "url": "https://www.allaboutcircuits.com/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_1": [
            {
                "id": "cy_1_1",
                "title": "Introduction to Penetration Tester",
                "description": "Master the fundamental concepts and prerequisites for becoming a Penetration Tester. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Penetration Tester?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "OffSec: Penetration Testing with Kali",
                        "url": "https://www.offsec.com/pwk/"
                    },
                    {
                        "title": "PortSwigger Web Security Academy",
                        "url": "https://portswigger.net/web-security"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "OffSec: Penetration Testing with Kali Advanced Labs",
                        "url": "https://www.offsec.com/pwk/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_2": [
            {
                "id": "cy_2_1",
                "title": "Introduction to Security Analyst",
                "description": "Master the fundamental concepts and prerequisites for becoming a Security Analyst. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Security Analyst?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_2_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    },
                    {
                        "title": "SANS: SEC401 Security Essentials",
                        "url": "https://www.sans.org/cyber-security-courses/security-essentials-network-endpoint-cloud/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_2_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "MIT 6.858: Computer Systems Security Advanced Labs",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_2_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_3": [
            {
                "id": "cy_3_1",
                "title": "Introduction to SOC Analyst",
                "description": "Master the fundamental concepts and prerequisites for becoming a SOC Analyst. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a SOC Analyst?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_3_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Maryland: Usable Security",
                        "url": "https://www.coursera.org/learn/usable-security"
                    },
                    {
                        "title": "Splunk Core Certified Power User",
                        "url": "https://www.splunk.com/en_us/training.html"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_3_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Maryland: Usable Security Advanced Labs",
                        "url": "https://www.coursera.org/learn/usable-security"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_3_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_4": [
            {
                "id": "cy_4_1",
                "title": "Introduction to Cryptographer",
                "description": "Master the fundamental concepts and prerequisites for becoming a Cryptographer. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Cryptographer?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_4_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Stanford CS255: Introduction to Cryptography",
                        "url": "https://crypto.stanford.edu/~dabo/cs255/"
                    },
                    {
                        "title": "MIT 6.875: Cryptography and Cryptanalysis",
                        "url": "https://ocw.mit.edu/courses/6-875-cryptography-and-cryptanalysis-spring-2005/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_4_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Stanford CS255: Introduction to Cryptography Advanced Labs",
                        "url": "https://crypto.stanford.edu/~dabo/cs255/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_4_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_5": [
            {
                "id": "cy_5_1",
                "title": "Introduction to Incident Responder",
                "description": "Master the fundamental concepts and prerequisites for becoming a Incident Responder. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Incident Responder?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_5_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "CMU: Intro to Computer Security",
                        "url": "https://www.cylab.cmu.edu/education/index.html"
                    },
                    {
                        "title": "SANS: FOR508 Advanced Incident Response",
                        "url": "https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_5_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "CMU: Intro to Computer Security Advanced Labs",
                        "url": "https://www.cylab.cmu.edu/education/index.html"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_5_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "cy_6": [
            {
                "id": "cy_6_1",
                "title": "Introduction to Security Architect",
                "description": "Master the fundamental concepts and prerequisites for becoming a Security Architect. Start with foundational courses.",
                "links": [
                    {
                        "title": "Stanford CS253: Web Security",
                        "url": "https://cs253.stanford.edu/"
                    },
                    {
                        "title": "MIT 6.858: Computer Systems Security",
                        "url": "https://css.csail.mit.edu/6.858/2022/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Security Architect?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_6_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Berkeley CS161: Computer Security",
                        "url": "https://cs161.org/"
                    },
                    {
                        "title": "Stanford CS155: Network Security",
                        "url": "https://cs155.stanford.edu/"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "cy_6_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Berkeley CS161: Computer Security Advanced Labs",
                        "url": "https://cs161.org/"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "cy_6_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "HackTheBox Academy",
                        "url": "https://academy.hackthebox.com/"
                    },
                    {
                        "title": "SANS Institute Certifications",
                        "url": "https://www.giac.org/"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ],
        "df_1": [
            {
                "id": "df_1_1",
                "title": "Introduction to Career Readiness",
                "description": "Master the fundamental concepts and prerequisites for becoming a Career Readiness. Start with foundational courses.",
                "links": [
                    {
                        "title": "Harvard: Professional Communication",
                        "url": "https://pll.harvard.edu/course/professional-communication"
                    },
                    {
                        "title": "Stanford: Designing Your Career",
                        "url": "https://lifedesignlab.stanford.edu/"
                    }
                ],
                "quiz": {
                    "question": "What is a core focus area for a Career Readiness?",
                    "options": [
                        "Data Analysis",
                        "The listed description",
                        "Marketing",
                        "Sales"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "df_1_2",
                "title": "Core Tools & Technologies",
                "description": "Learn the essential software, tools, and methodologies used in the industry.",
                "links": [
                    {
                        "title": "Effective Technical Communication",
                        "url": "https://www.edx.org/course/effective-communication"
                    },
                    {
                        "title": "Agile & Scrum Fundamentals",
                        "url": "https://www.scrum.org/pathway/scrum-master"
                    }
                ],
                "quiz": {
                    "question": "Which tool is commonly used in this workflow?",
                    "options": [
                        "Photoshop",
                        "Industry Standard Tools",
                        "Excel",
                        "Word"
                    ],
                    "answer": 1
                }
            },
            {
                "id": "df_1_3",
                "title": "Advanced Practical Labs",
                "description": "Apply your skills through hands-on labs, guided projects, and open source contributions.",
                "links": [
                    {
                        "title": "Effective Technical Communication Advanced Labs",
                        "url": "https://www.edx.org/course/effective-communication"
                    },
                    {
                        "title": "Real-World Projects & Capstones",
                        "url": "https://github.com/explore"
                    }
                ],
                "quiz": {
                    "question": "What is the best way to solidify your skills?",
                    "options": [
                        "Reading",
                        "Watching Videos",
                        "Hands-on Labs",
                        "Sleeping"
                    ],
                    "answer": 2
                }
            },
            {
                "id": "df_1_4",
                "title": "Job Preparation & Interviews",
                "description": "Prepare a portfolio, review interview questions, and get ready to apply for roles.",
                "links": [
                    {
                        "title": "Mock Interviews & Resume Reviews",
                        "url": "https://pramp.com"
                    },
                    {
                        "title": "LinkedIn Learning: Job Search Strategies",
                        "url": "https://www.linkedin.com/learning/paths/finding-a-job"
                    }
                ],
                "quiz": {
                    "question": "What is essential before applying?",
                    "options": [
                        "A tailored resume",
                        "A nap",
                        "A new computer",
                        "Nothing"
                    ],
                    "answer": 0
                }
            }
        ]
    },

    // Analytics Helpers
    calculateAccuracy: function (completed, failed, timeTaken) {
        if (completed === 0 && failed === 0) return 0;
        let baseAcc = (completed / (completed + failed)) * 100;
        let avgTime = timeTaken / (completed + failed);
        if (avgTime > 5) {
            baseAcc -= (avgTime - 5) * 2;
        }
        return Math.max(0, Math.min(100, Math.round(baseAcc)));
    },

    calculateReadiness: function (accuracy, completed) {
        let score = (accuracy * 0.6) + (Math.min(completed / 20, 1) * 40);
        return Math.round(score);
    },

    getDomainHighlight: function (domains) {
        if (!domains || Object.keys(domains).length === 0) return 'None';
        return Object.keys(domains).reduce((a, b) => domains[a] > domains[b] ? a : b);
    },


    assignTask: function (taskName) {
        const dept = this.currentUser && this.currentUser.department ? this.currentUser.department : 'your department';
        alert(`Successfully assigned "${taskName}" to all students in ${dept}.`);
    },

    getAvatarUrl: function (user, role) {
        const apiBaseUrl = 'http://' + window.location.hostname + ':3000';
        user = user || this.currentUser;
        role = role || this.currentRole;
        if (role === 'admin') {
            return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.department || 'Admin')}&background=3f3f46&color=fff`;
        } else if (user && user.avatar_url) {
            return apiBaseUrl + user.avatar_url;
        } else if (user && user.name) {
            return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=27272a&color=fff`;
        }
        return `https://ui-avatars.com/api/?name=User&background=27272a&color=fff`;
    },

    // Navigation function
    navigate: function (path, param = null) {
        const updateDOM = () => {
            this.currentRoute = path;

            // Update active class on nav
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.path === path) {
                    link.classList.add('active');
                }
            });

            // Render appropriate view
            const contentDiv = document.getElementById('app-content');
            const mainNav = document.getElementById('main-nav');

            if (path === 'login') {
                if (mainNav) mainNav.style.display = 'none';
                contentDiv.innerHTML = this.views.login();
                return;
            }

            if (mainNav) mainNav.style.display = 'flex';

            // Check if it's a scroll section
            const scrollSections = ['home', 'tasks', 'innovation', 'events', 'employment'];
            if (scrollSections.includes(path)) {
                // Check if main scroll app is rendered
                if (!document.getElementById('scroll-container')) {
                    contentDiv.innerHTML = this.renderMainScrollApp();
                    this.loadInnovationData(); // Since innovation view is inside
                    if (this.currentRole === 'student') {
                        this.loadCompaniesData();
                        this.loadJobsData();
                    }
                    this.setupScrollSpy();
                }

                // If navigating to tasks, re-render the tasks section in case dept changed
                if (path === 'tasks') {
                    const tasksSection = document.getElementById('tasks');
                    if (tasksSection) {
                        tasksSection.innerHTML = this.views.allTasks();
                    }
                }

                // Scroll to section
                const section = document.getElementById(path);
                if (section) {
                    // Add some offset for navbar
                    const navHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 60;
                    const top = section.getBoundingClientRect().top + window.scrollY - navHeight;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
                return;
            }

            contentDiv.innerHTML = ''; // Clear current for non-scroll views
            if (path === 'jobs') {
                contentDiv.innerHTML = this.views.jobsList(param);
            } else if (path === 'task') {
                contentDiv.innerHTML = this.views.task(param);
            } else if (path === 'roadmap') {
                contentDiv.innerHTML = this.views.roadmap(param);
            } else if (path === 'profile') {
                contentDiv.innerHTML = this.views.profile();
            } else if (path === 'studentDetail') {
                contentDiv.innerHTML = this.views.studentDetail(param);
            } else if (path === 'roadmapStage') {
                contentDiv.innerHTML = this.views.roadmapStage(param);
            } else if (path === 'evaluation') {
                contentDiv.innerHTML = this.views.evaluation(param);
            }

            // Scroll to top
            window.scrollTo(0, 0);
        };

        // Use modern View Transitions API if available for trendy page changes
        if (document.startViewTransition) {
            document.startViewTransition(() => {
                updateDOM();
            });
        } else {
            updateDOM();
        }
    },

    switchRoadmap: function (dept) {
        this.selectedRoadmapDept = dept;
        const tasksSection = document.getElementById('tasks');
        if (tasksSection) {
            tasksSection.innerHTML = this.views.allTasks();
        }
    },

    renderMainScrollApp: function () {
        const homeContent = this.currentRole === 'student' ? this.views.studentHome() : this.views.companyDashboard();

        return `
            <div id="scroll-container">
                <section id="home" style="padding-top: 2rem; min-height: 100vh;">
                    ${homeContent}
                </section>
                ${this.currentRole !== 'company' ? `
                <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4rem 0;"></div>
                <section id="tasks" style="padding-top: 60px; min-height: 100vh;">
                    ${this.views.allTasks()}
                </section>
                ` : ''}
                <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4rem 0;"></div>
                <section id="innovation" style="padding-top: 60px; min-height: 100vh;">
                    ${this.views.innovation()}
                </section>
                ${this.currentRole !== 'company' ? `
                <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4rem 0;"></div>
                <section id="events" style="padding-top: 60px; min-height: 100vh;">
                    ${this.views.events()}
                </section>
                ` : ''}
                ${this.currentRole === 'student' ? `
                <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4rem 0;"></div>
                <section id="employment" style="padding-top: 60px; min-height: 100vh;">
                    ${this.views.seekEmployment()}
                </section>
                ` : ''}
            </div>
        `;
    },

    setupScrollSpy: function () {
        setTimeout(() => {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-links .nav-link');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const currentId = entry.target.id;
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.dataset.path === currentId) {
                                link.classList.add('active');
                            }
                        });
                        app.currentRoute = currentId;
                    }
                });
            }, { threshold: 0.3, rootMargin: "-60px 0px 0px 0px" });

            sections.forEach(section => {
                observer.observe(section);
            });
        }, 100);
    },

    // Auth functions
    showLoginForm: function (role) {
        this.loginFormState = role;
        this.navigate('login');
    },

    submitLogin: async function (event, role) {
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

            const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*]).{8,}$/;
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
                const response = await fetch(`${API_BASE}/auth/register`, {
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
                const response = await fetch(`${API_BASE}/auth/login`, {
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

                const metricsRes = await fetch(`${API_BASE}/dashboard/student/${this.currentUser.id}`);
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
        } else if (role === 'company-register') {
            const companyName = document.getElementById('reg-company-name').value;
            const email = document.getElementById('reg-company-email').value;
            const password = document.getElementById('reg-company-password').value;

            if (!companyName || !email || !password) { alert('All fields are required.'); return; }

            try {
                const response = await fetch(`${API_BASE}/auth/register-company`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ companyName, email, password })
                });

                if (response.ok) {
                    alert('Company registration successful! Please login.');
                    app.showLoginForm('company-login');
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
        } else if (role === 'company-login') {
            const email = document.getElementById('login-company-email').value;
            const password = document.getElementById('login-company-password').value;

            if (!email || !password) { alert('Email and Password are required.'); return; }

            try {
                const response = await fetch(`${API_BASE}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ role: 'company', email, password })
                });

                if (!response.ok) {
                    const errData = await response.json();
                    alert('Error: ' + errData.error);
                    return;
                }

                const data = await response.json();
                this.currentRole = 'company';
                this.currentUser = data.user;

                const companyRes = await fetch(`${API_BASE}/dashboard/company/${this.currentUser.id}`);
                if (companyRes.ok) {
                    this.companyDashboardData = await companyRes.json();
                }
            } catch (err) {
                console.error(err);
                alert('Error connecting to backend: ' + err.message);
                return;
            }
        }

        document.getElementById('current-role-badge').innerText = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);
        document.getElementById('profile-role').innerText = this.currentRole === 'student' ? 'Student Account' : 'Company Account';

        const displayName = this.currentRole === 'student' ? this.currentUser.name : this.currentUser.company_name;
        const avatarUrl = this.currentRole === 'student'
            ? this.getAvatarUrl()
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(this.currentUser.company_name)}&background=10b981&color=fff`;

        document.getElementById('profile-img').src = avatarUrl;
        document.getElementById('profile-name').innerText = displayName;

        localStorage.setItem('dayzer0_role', this.currentRole);
        localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));

        this.loginFormState = null;
        this.updateNavForRole();
        this.navigate('home');
        if (this.currentRole === 'student') {
            this.loadNotifications();
            setInterval(() => this.loadNotifications(), 15000); // Check every 15s
        }
    },

    updateNavForRole: function () {
        const navTasks = document.getElementById('nav-tasks');
        const navEvents = document.getElementById('nav-events');
        const navEmployment = document.getElementById('nav-employment');

        if (this.currentRole === 'company') {
            if (navTasks) navTasks.style.display = 'none';
            if (navEvents) navEvents.style.display = 'none';
            if (navEmployment) navEmployment.style.display = 'none';
        } else {
            if (navTasks) navTasks.style.display = 'inline-block';
            if (navEvents) navEvents.style.display = 'inline-block';
            if (navEmployment) navEmployment.style.display = 'inline-block';
        }
    },

    toggleNotifications: function (event) {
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

    loadNotifications: async function () {
        if (!this.currentUser || !this.currentUser.id) return;

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/notifications/${this.currentUser.id}`);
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
                    html += `
                        <div style="padding: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); ${n.is_read ? 'opacity: 0.7;' : 'background: rgba(99, 102, 241, 0.1);'}">
                            <div style="font-size: 0.85rem; margin-bottom: 0.25rem;">${n.message}</div>
                            <div style="font-size: 0.7rem; color: var(--text-muted);">${new Date(n.created_at).toLocaleString()}</div>
                            ${!n.is_read ? `<button onclick="app.markNotificationRead(${n.id})" style="background: none; border: none; color: var(--accent); font-size: 0.75rem; cursor: pointer; margin-top: 0.25rem;">Mark as read</button>` : ''}
                        </div>
                    `;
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

    markNotificationRead: async function (notifId) {
        const API_BASE = '/api';
        try {
            await fetch(`${API_BASE}/notifications/mark-read/${notifId}`, { method: 'POST' });
            this.loadNotifications(); // Reload list
        } catch (err) {
            console.error('Failed to mark read', err);
        }
    },

    contactIdeaOwner: async function (recipientId, ideaTitle) {
        if (!this.currentUser || !this.currentUser.id) {
            alert("You must be logged in to contact users.");
            return;
        }

        if (this.currentUser.id === recipientId) {
            alert("This is your own idea!");
            return;
        }

        const msg = prompt("Enter a short message to send to the owner:", `Hi, I'm interested in your idea '${ideaTitle}'!`);
        if (!msg) return;

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/notifications/contact`, {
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


    removeAvatar: async function () {
        if (!confirm('Are you sure you want to remove your profile photo?')) return;

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/profile/avatar`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ student_id: this.currentUser.id })
            });

            if (response.ok) {
                this.currentUser.avatar_url = null;
                localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));

                const newAvatarUrl = this.getAvatarUrl();
                document.getElementById('profile-img').src = newAvatarUrl;
                const pageAvatar = document.getElementById('profile-page-avatar');
                if (pageAvatar) pageAvatar.src = newAvatarUrl;

                alert('Profile photo removed.');
            } else {
                const errData = await response.json();
                alert('Error: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    editProfileDetails: async function () {
        const newUsn = prompt('Enter your new USN (alphanumeric) or leave blank to keep current:', this.currentUser.usn);
        if (newUsn && !/^[A-Za-z0-9]+$/.test(newUsn)) {
            alert('Invalid USN format.');
            return;
        }

        const newDept = prompt('Enter your new Department or leave blank to keep current:', this.currentUser.department);

        const targetUsn = newUsn || this.currentUser.usn;
        const targetDept = newDept || this.currentUser.department;

        if (targetUsn === this.currentUser.usn && targetDept === this.currentUser.department) {
            return; // No changes
        }

        const currentPassword = prompt('Enter your current password to confirm this change:');
        if (!currentPassword) return;

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/profile/details`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    student_id: this.currentUser.id,
                    newUsn: targetUsn,
                    newDept: targetDept,
                    currentPassword: currentPassword
                })
            });

            if (response.ok) {
                const data = await response.json();
                this.currentUser.usn = data.usn;
                this.currentUser.department = data.department;
                localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));
                alert('Profile details successfully updated!');
                this.navigate('profile'); // Refresh profile view
            } else {
                const errData = await response.json();
                alert('Error: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    submitPitch: async function (event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        formData.append('student_id', this.currentUser.id);
        formData.append('student_name', this.currentUser.name);

        const API_BASE = '/api';

        try {
            const response = await fetch(`${API_BASE}/innovation/pitch`, {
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

    loadInnovationData: async function () {
        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/innovation/ideas`);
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
                    html += `
                        <div class="glass-card mb-4" style="margin-bottom: 1rem;">
                            <div class="flex justify-between items-center mb-4">
                                <div class="flex items-center gap-2">
                                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(idea.student_name)}" style="width:40px; border-radius:50%;">
                                    <div>
                                        <h4 style="margin:0;">${idea.title}</h4>
                                        <small class="text-muted">By ${idea.student_name} • ${new Date(idea.created_at).toLocaleDateString()}</small>
                                    </div>
                                </div>
                                <span class="tag">Idea</span>
                            </div>
                            <p class="text-muted" style="white-space: pre-wrap;">${idea.description}</p>
                            
                            <div class="flex gap-2" style="margin-top: 1rem;">
                                <a href="${idea.pdf_path}" target="_blank" class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;"><i class="ri-file-pdf-line"></i> View Pitch Document</a>
                                <button onclick="app.contactIdeaOwner(${idea.student_id}, '${idea.title.replace(/'/g, "\'")}')" class="btn btn-primary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem; margin-left: 0.5rem;"><i class="ri-message-2-line"></i> Contact User</button>
                            </div>
                        </div>
                    `;
                });
                container.innerHTML = html;
            }
        } catch (err) {
            console.error('Failed to load ideas', err);
        }
    },

    loadCompaniesData: async function () {
        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/companies`);
            let subscriptions = [];
            
            if (this.currentRole === 'student' && this.currentUser) {
                const subRes = await fetch(`${API_BASE}/companies/subscriptions/${this.currentUser.id}`);
                if (subRes.ok) {
                    const subData = await subRes.json();
                    subscriptions = subData.subscriptions || [];
                }
            }

            if (response.ok) {
                const data = await response.json();
                const container = document.getElementById('companies-container');
                if (!container) return;

                if (data.companies.length === 0) {
                    container.innerHTML = '<h2 class="section-title">Registered Companies</h2><p class="text-muted">No companies have registered yet.</p>';
                    return;
                }

                let html = '<h2 class="section-title">Registered Companies</h2>';
                data.companies.forEach(company => {
                    const isSubscribed = subscriptions.includes(company.id);
                    const subBtnClass = isSubscribed ? 'btn-outline' : 'btn-secondary';
                    const subBtnText = isSubscribed ? '<i class="ri-check-line"></i> Subscribed' : '<i class="ri-notification-3-line"></i> Subscribe';

                    html += `
                        <div class="glass-card mb-4" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                            <div class="flex items-center gap-4">
                                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(company.company_name)}&background=10b981&color=fff" style="width:50px; border-radius:12px;">
                                <div>
                                    <h3 style="margin:0; font-size: 1.2rem;">${company.company_name}</h3>
                                    <span class="tag" style="margin-top: 0.5rem; display: inline-block;">Actively Hiring</span>
                                </div>
                            </div>
                            <div style="display: flex; gap: 1rem; align-items: center;">
                                <button onclick="app.toggleCompanySubscription(${company.id}, ${isSubscribed})" class="btn ${subBtnClass}" style="padding: 0.5rem 1rem;">${subBtnText}</button>
                                <button onclick="app.applyForJob(${company.id})" class="btn btn-primary" style="padding: 0.5rem 1.5rem;"><i class="ri-briefcase-4-line"></i> Apply Now</button>
                            </div>
                        </div>
                    `;
                });
                container.innerHTML = html;
            }
        } catch (err) {
            console.error('Failed to load companies', err);
        }
    },

    loadJobsData: async function () {
        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/jobs`);
            if (response.ok) {
                const data = await response.json();
                const container = document.getElementById('jobs-container');
                if (!container) return;

                const realJobs = data.jobs ? data.jobs.filter(j => j.title !== 'General Application') : [];

                if (realJobs.length === 0) {
                    container.innerHTML = '<h2 class="section-title" style="margin-top: 2rem;">Available Job Vacancies</h2><p class="text-muted">No specific job vacancies announced yet.</p>';
                    return;
                }

                let html = '<h2 class="section-title" style="margin-top: 2rem;">Available Job Vacancies</h2>';
                realJobs.forEach(job => {
                    html += `
                        <div class="glass-card mb-4" style="margin-bottom: 1rem; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <div class="flex items-center gap-4">
                                    <img src="${job.logo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company_name)}&background=10b981&color=fff`}" style="width:50px; border-radius:12px;">
                                    <div>
                                        <h3 style="margin:0; font-size: 1.3rem;">${job.title}</h3>
                                        <p class="text-muted" style="margin: 0; font-size: 0.9rem;">${job.company_name} • ${job.location || 'Remote'}</p>
                                    </div>
                                </div>
                                <span class="tag" style="background: rgba(16, 185, 129, 0.1); color: var(--success); border: 1px solid rgba(16, 185, 129, 0.3);">New Vacancy</span>
                            </div>
                            
                            <p style="font-size: 0.95rem; margin-top: 0.5rem; color: #d1d5db; line-height: 1.5;">${job.description}</p>
                            
                            <div style="background: rgba(255,255,255,0.05); padding: 0.75rem; border-radius: 0.5rem;">
                                <strong style="font-size: 0.85rem; color: var(--text-muted); display: block; margin-bottom: 0.25rem;">Requirements (ATS Keywords):</strong>
                                <span style="font-size: 0.85rem; color: #fff;">${job.requirements}</span>
                            </div>

                            <button onclick="app.applyForJob(${job.company_id}, ${job.id})" class="btn btn-primary" style="align-self: flex-start; padding: 0.5rem 1.5rem; margin-top: 0.5rem;"><i class="ri-briefcase-4-line"></i> Apply Now</button>
                        </div>
                    `;
                });
                container.innerHTML = html;
            }
        } catch (err) {
            console.error('Failed to load jobs', err);
        }
    },

    toggleCompanySubscription: async function (companyId, currentlySubscribed) {
        if (!this.currentUser || this.currentRole !== 'student') return;

        const API_BASE = '/api';
        const method = currentlySubscribed ? 'DELETE' : 'POST';

        try {
            const response = await fetch(`${API_BASE}/companies/subscribe`, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    student_id: this.currentUser.id,
                    company_id: companyId
                })
            });

            if (response.ok) {
                // Reload the view to update the button states
                this.loadCompaniesData();
            } else {
                const data = await response.json();
                alert('Error: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend.');
        }
    },

    applyForJob: async function(companyId, jobId = null) {
        if (!this.currentUser || !this.currentUser.id || this.currentRole !== 'student') {
            alert('You must be logged in as a student to apply.');
            return;
        }

        const resumeHtml = this.generateResumeHTML();
        if (!resumeHtml) {
            alert('Could not generate resume.');
            return;
        }

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/jobs/apply`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    student_id: this.currentUser.id,
                    company_id: companyId,
                    job_id: jobId,
                    resume_html: resumeHtml
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message || 'Successfully applied!');
            } else {
                alert('Application Failed: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    startEvaluation: function (dept, stageId) {
        const generatedQuestions = this.generateStepQuiz(dept, stageId);
        this.evalState = {
            isActive: true,
            currentIdx: 0,
            score: 0,
            dept: dept,
            stageId: stageId,
            questions: generatedQuestions
        };
        this.navigate('evaluation');
    },

    submitEvalAnswer: async function () {
        const btn = document.getElementById('eval-submit');
        const selected = btn.dataset.selected;
        
        if (!selected) {
            alert('Please select an answer.');
            return;
        }

        const currentQuestion = this.evalState.questions[this.evalState.currentIdx];
        if (parseInt(selected) === currentQuestion.a) {
            this.evalState.score++;
        }

        this.evalState.currentIdx++;

        if (this.evalState.currentIdx >= this.evalState.questions.length) {
            // Finish evaluation
            const percentage = Math.round((this.evalState.score / this.evalState.questions.length) * 100);
            
            if (percentage >= 75) {
                alert(`Congratulations! You scored ${percentage}% and passed the evaluation.`);
                
                // Update local metrics
                this.studentMetrics.coursesCompleted++;
                // Recalculate average accuracy locally roughly
                this.studentMetrics.accuracy = Math.round(((this.studentMetrics.accuracy * (this.studentMetrics.coursesCompleted - 1)) + percentage) / this.studentMetrics.coursesCompleted);
                
                // Send update to backend to officially update metrics
                const API_BASE = '/api';
                try {
                    await fetch(`${API_BASE}/students/metrics/update`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            student_id: this.currentUser.id,
                            quiz_score_percentage: percentage
                        })
                    });
                } catch (err) {
                    console.error("Failed to update metrics on backend", err);
                }

                this.evalState.isActive = false;
                this.navigate('tasks');
            } else {
                alert(`You scored ${percentage}%. You need at least 75% to pass. Please review the material and try again.`);
                this.evalState.isActive = false;
                this.navigate('tasks');
            }
        } else {
            // Next question
            this.navigate('evaluation');
        }
    },

    announceVacancy: async function(event) {
        event.preventDefault();
        if (!this.currentUser || this.currentRole !== 'company') {
            alert('You must be logged in as a company to announce a vacancy.');
            return;
        }

        const title = document.getElementById('vacancy-title').value;
        const description = document.getElementById('vacancy-desc').value;
        const requirements = document.getElementById('vacancy-reqs').value;

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/jobs/announce`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    company_id: this.currentUser.id,
                    company_name: this.currentUser.company_name,
                    title: title,
                    description: description,
                    requirements: requirements
                })
            });

            const data = await response.json();
            if (response.ok) {
                alert('Vacancy announced successfully! Subscribed students have been notified.');
                event.target.reset(); // Clear the form
            } else {
                alert('Failed to announce vacancy: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    logout: function () {
        this.currentRole = null;
        this.currentUser = null;
        localStorage.removeItem('dayzer0_role');
        localStorage.removeItem('dayzer0_user');
        this.navigate('login');
    },

    // --- New Features Methods ---
    uploadAvatar: async function (event) {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('avatar', file);
        formData.append('student_id', this.currentUser.id);

        const API_BASE = '/api';
        try {
            const response = await fetch(`${API_BASE}/profile/upload-avatar`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                this.currentUser.avatar_url = data.avatar_url;
                localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));

                // Update UI immediately
                const newAvatarUrl = this.getAvatarUrl();
                document.getElementById('profile-img').src = newAvatarUrl;
                const pageAvatar = document.getElementById('profile-page-avatar');
                if (pageAvatar) pageAvatar.src = newAvatarUrl;

                alert('Profile photo updated successfully!');
            } else {
                const errData = await response.json();
                alert('Error uploading photo: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    generateResumeHTML: function () {
        if (!this.currentUser) return '';

        const incCourses = document.getElementById('res-chk-courses') ? document.getElementById('res-chk-courses').checked : true;
        const incMetrics = document.getElementById('res-chk-metrics') ? document.getElementById('res-chk-metrics').checked : true;
        const incHackathons = document.getElementById('res-chk-hackathons') ? document.getElementById('res-chk-hackathons').checked : true;

        let coursesHtml = '';
        if (incCourses) {
            coursesHtml = `
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #3f3f46; border-bottom: 2px solid #e4e4e7; padding-bottom: 0.25rem; margin-bottom: 0.75rem;">Courses Completed</h3>
                    <ul style="list-style-type: square; margin-left: 1.5rem; color: #52525b;">
                        <li>Web3 Basics</li>
                        <li>Advanced Solidity</li>
                        <li>React Frontend</li>
                        <li>Data Science 101</li>
                    </ul>
                </div>
            `;
        }

        let metricsHtml = '';
        if (incMetrics) {
            metricsHtml = `
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #3f3f46; border-bottom: 2px solid #e4e4e7; padding-bottom: 0.25rem; margin-bottom: 0.75rem;">Performance Metrics</h3>
                    <div style="display: flex; gap: 2rem; color: #52525b;">
                        <div><strong>Tasks Completed:</strong> ${this.studentMetrics ? this.studentMetrics.coursesCompleted : 12}</div>
                        <div><strong>Avg. Accuracy:</strong> ${this.studentMetrics ? this.studentMetrics.accuracy : '94%'}</div>
                        <div><strong>Learning Speed:</strong> Fast</div>
                    </div>
                </div>
            `;
        }

        let hackathonsHtml = '';
        if (incHackathons) {
            hackathonsHtml = `
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #3f3f46; border-bottom: 2px solid #e4e4e7; padding-bottom: 0.25rem; margin-bottom: 0.75rem;">Hackathons & Projects</h3>
                    <ul style="list-style-type: square; margin-left: 1.5rem; color: #52525b;">
                        <li><strong>Global Web3 Hackathon:</strong> Built a decentralized identity solution.</li>
                        <li><strong>Student Cyber Challenge:</strong> Ranked top 10 in CTF event.</li>
                    </ul>
                </div>
            `;
        }

        return `
            <div id="resume-document" style="font-family: 'Inter', sans-serif; color: #27272a; padding: 1rem;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h1 style="font-size: 2.5rem; margin: 0; color: #18181b;">${this.currentUser.name}</h1>
                    <p style="font-size: 1.1rem; color: #52525b; margin: 0.25rem 0;">${this.currentUser.department} Student | USN: ${this.currentUser.usn}</p>
                    <p style="font-size: 0.9rem; color: #71717a;">Generated via DayZer0 Platform</p>
                </div>
                ${coursesHtml}
                ${metricsHtml}
                ${hackathonsHtml}
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #3f3f46; border-bottom: 2px solid #e4e4e7; padding-bottom: 0.25rem; margin-bottom: 0.75rem;">Skills</h3>
                    <p style="color: #52525b;">JavaScript, React, Solidity, Node.js, Python, Cybersecurity Fundamentals</p>
                </div>
            </div>
        `;
    },

    previewResume: function () {
        const html = this.generateResumeHTML();
        document.getElementById('resume-preview-content').innerHTML = html;
        document.getElementById('resume-modal').style.display = 'flex';
    },

    exportResumePDF: function (fromPreview = false) {
        let element;
        if (fromPreview) {
            element = document.getElementById('resume-document');
        } else {
            // Generate it invisibly to export
            const container = document.createElement('div');
            container.innerHTML = this.generateResumeHTML();
            element = container.firstElementChild;
        }

        if (!element) return;

        const opt = {
            margin: 1,
            filename: `${this.currentUser.name.replace(/\s+/g, '_')}_Resume.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            if (fromPreview) document.getElementById('resume-modal').style.display = 'none';
        });
    },

    // Views definitions
    views: {
        allTasks: function () {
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

        jobsList: function (dept) {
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

        roadmap: function (param) {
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
                const isActive = index === 1;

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


        roadmapStage: function (param) {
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
                return `
                    <div class="page-container">
                        <h2>Stage not found.</h2>
                        <button class="btn btn-outline" onclick="app.navigate('tasks')">Back</button>
                    </div>
                `;
            }

            const linksHtml = currentStage.links.map(l => `
                <div class="glass-card" style="padding: 1.5rem; margin-bottom: 1rem; border: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: space-between; border-radius: 12px; transition: background 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.03)'">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i class="ri-link-m" style="color: #a1a1aa; font-size: 1.2rem;"></i>
                        <div style="display: flex; flex-direction: column;">
                            <h4 style="margin: 0; font-size: 1.1rem; font-weight: 500;">${l.title}</h4>
                            <span style="color: #71717a; font-size: 0.85rem; margin-top: 0.2rem;">${l.url}</span>
                        </div>
                    </div>
                    <a href="${l.url}" target="_blank" style="color: var(--primary); font-size: 1.4rem; text-decoration: none;">
                        <i class="ri-external-link-line"></i>
                    </a>
                </div>
            `).join('');

            return `
                <div class="page-container" style="max-width: 900px; margin: 0 auto; padding-top: 2rem;">
                    
                    <button class="btn btn-outline" style="border-radius: 50px; padding: 0.4rem 1.2rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;" onclick="app.navigate('roadmap','${parentDept}|${jobId}')">
                        <i class="ri-arrow-left-line"></i> Back to Roadmap
                    </button>
                    
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                        <i class="ri-map-pin-line" style="font-size: 2rem; color: white;"></i>
                        <h1 style="margin: 0; font-size: 2rem;">${currentStage.title}</h1>
                    </div>
                    
                    <div class="glass-card" style="padding: 2rem; border-radius: 16px; background: rgba(39, 39, 42, 0.4); border: 1px solid rgba(255,255,255,0.05); margin-bottom: 3rem;">
                        <p style="margin: 0; color: #a1a1aa; font-size: 1.1rem; line-height: 1.6;">${currentStage.description}</p>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1.5rem;">
                        <i class="ri-book-read-line" style="font-size: 1.4rem; color: #a1a1aa;"></i>
                        <h2 style="margin: 0; font-size: 1.4rem; color: white;">Recommended Resources</h2>
                    </div>
                    
                    <div style="margin-bottom: 3rem;">
                        ${linksHtml}
                    </div>
                    
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.3); border-radius: 16px; padding: 3rem; text-align: center; background: rgba(99, 102, 241, 0.05);">
                        <h3 style="margin: 0 0 1rem 0; font-size: 1.5rem;">Ready for the next step?</h3>
                        <p style="color: #a1a1aa; margin: 0 0 2rem 0;">Take the evaluation to unlock the next checkpoint.</p>
                        <button class="btn btn-primary" style="padding: 0.8rem 2rem; font-size: 1.1rem; border-radius: 8px; box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);" onclick="app.startEvaluation('${parentDept}', '${stageId}')">
                            Start Evaluation
                        </button>
                    </div>
                </div>
            `;
        },

        evaluation: function () {
            if (!app.evalState.isActive) {
                return `<div class="page-container"><h2>No active evaluation.</h2><button class="btn btn-outline" onclick="app.navigate('tasks')">Back</button></div>`;
            }

            const currentIdx = app.evalState.currentIdx;
            const quiz = app.evalState.questions[currentIdx];
            
            const optionsHtml = quiz.opts.map((opt, idx) => `
                <button class="eval-option" onclick="this.parentElement.querySelectorAll('.eval-option').forEach(b => b.classList.remove('selected')); this.classList.add('selected'); document.getElementById('eval-submit').dataset.selected = '${idx}';">${opt}</button>
            `).join('');

            return `
                <div class="page-container" style="max-width: 600px; margin: 0 auto;">
                    <button class="btn btn-outline" style="margin-bottom: 2rem; padding: 0.5rem 1rem;" onclick="app.evalState.isActive = false; app.navigate('roadmapStage', app.evalState.dept + '|' + app.evalState.stageId)"><i class="ri-arrow-left-line"></i> Cancel Evaluation</button>
                    
                    <div class="glass-card" style="text-align: center;">
                        <div style="margin-bottom: 1rem; color: var(--text-muted); font-size: 0.9rem;">
                            Question ${currentIdx + 1} of ${app.evalState.questions.length}
                        </div>
                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; margin-bottom: 2rem; overflow: hidden;">
                            <div style="width: ${((currentIdx) / app.evalState.questions.length) * 100}%; height: 100%; background: var(--primary);"></div>
                        </div>

                        <div style="margin-bottom: 2rem;">
                            <i class="ri-question-answer-line" style="font-size: 3rem; color: var(--primary);"></i>
                        </div>
                        <h2 style="margin-bottom: 1.5rem; font-size: 1.3rem;">${quiz.q}</h2>
                        
                        <div style="margin-bottom: 2rem; display: flex; flex-direction: column; gap: 0.5rem;">
                            ${optionsHtml}
                        </div>
                        
                        <button id="eval-submit" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;" onclick="app.submitEvalAnswer()">
                            ${currentIdx === app.evalState.questions.length - 1 ? 'Submit Evaluation' : 'Next Question'}
                        </button>
                    </div>
                </div>
            `;
        },
        login: function () {
            let formContent = '';

            if (app.loginFormState === 'student-register') {
                formContent = `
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
                `;
            } else if (app.loginFormState === 'student-login') {
                formContent = `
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
                `;
            } else if (app.loginFormState === 'company-register') {
                formContent = `
                    <p class="text-muted" style="margin-bottom: 2rem;">Register Company Account</p>
                    <form onsubmit="app.submitLogin(event, 'company-register')" style="width: 100%;">
                        <div class="form-group">
                            <label>Company Name</label>
                            <input type="text" id="reg-company-name" class="form-input" required placeholder="e.g. SpaceX">
                        </div>
                        <div class="form-group">
                            <label>Official Company Email</label>
                            <input type="email" id="reg-company-email" class="form-input" required placeholder="contact@spacex.com">
                            <small class="text-muted" style="display: block; margin-top: 0.5rem;">Note: Personal email domains (gmail, yahoo, etc.) are not allowed.</small>
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="reg-company-password" class="form-input" required placeholder="Enter secure password">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;">Register Company</button>
                        <button type="button" class="btn btn-outline" onclick="app.showLoginForm(null)" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Back</button>
                    </form>
                `;
            } else if (app.loginFormState === 'company-login') {
                formContent = `
                    <p class="text-muted" style="margin-bottom: 2rem;">Company Login</p>
                    <form onsubmit="app.submitLogin(event, 'company-login')" style="width: 100%;">
                        <div class="form-group">
                            <label>Official Company Email</label>
                            <input type="email" id="login-company-email" class="form-input" required placeholder="contact@company.com">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="login-company-password" class="form-input" required placeholder="Enter password">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 1rem;">Login</button>
                        <button type="button" class="btn btn-outline" onclick="app.showLoginForm(null)" style="width: 100%; padding: 1rem; margin-top: 0.5rem;">Back</button>
                    </form>
                `;
            } else {
                formContent = `
                    <p class="text-muted" style="margin-bottom: 2rem;">Sign in to your account</p>
                    <div class="flex-col gap-4" style="width: 100%;">
                        <button class="btn btn-primary" onclick="app.showLoginForm('student-login')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-user-smile-line" style="margin-right: 0.5rem;"></i> Login as Student
                        </button>
                        <button class="btn btn-outline" onclick="app.showLoginForm('student-register')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-user-add-line" style="margin-right: 0.5rem;"></i> Create Student Account
                        </button>
                        <hr style="border-color: rgba(255,255,255,0.1); margin: 0.5rem 0;">
                        <button class="btn btn-primary" onclick="app.showLoginForm('company-login')" style="width: 100%; padding: 1rem; font-size: 1.1rem; background: var(--success); border-color: var(--success); color: white;">
                            <i class="ri-building-4-line" style="margin-right: 0.5rem;"></i> Company Login
                        </button>
                        <button class="btn btn-outline" onclick="app.showLoginForm('company-register')" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
                            <i class="ri-building-line" style="margin-right: 0.5rem;"></i> Register Company
                        </button>
                    </div>
                `;
            }

            return `
                <div class="page-container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
                    <div class="glass-card" style="width: 100%; max-width: 400px; text-align: center; padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center;">
                        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem;">Day<span class="text-accent">Zer0</span></h1>
                        ${formContent}
                    </div>
                </div>
            `;
        },
        studentHome: function () {
            let tasksHtml = app.tasks.map(task => `
                <div class="list-item">
                    <div class="list-info">
                        <h4 style="font-size:1.1rem; margin-bottom:0.25rem;">${task.title}</h4>
                        <p style="font-size:0.85rem; color:var(--text-muted);"><span class="tag" style="background:rgba(99,102,241,0.1); color:var(--primary); padding:0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem;">${task.type}</span> ${task.status}</p>
                    </div>
                    <button class="btn btn-outline" style="border:none; color:var(--primary); background: transparent;"><i class="ri-play-circle-line" style="font-size:1.8rem;"></i></button>
                </div>
            `).join('');

            const readinessScore = app.studentMetrics.accuracyPercentage || 85;

            return `
                <div class="page-container">
                    
                    <!-- 1. Personalized Welcome Banner -->
                    <div style="margin-bottom: 5rem; padding-top: 1rem;">
                        <h1 style="font-size: 2.8rem; font-weight: 300; margin-bottom: 0.8rem;">
                            Good to see you, <strong style="font-weight: 700; color: var(--primary);">${app.currentUser?.name?.split(' ')[0] || 'Student'}</strong>!
                        </h1>
                        <p style="font-size: 1.15rem; color: var(--text-muted); max-width: 650px; line-height: 1.6;">
                            You are currently <strong style="color: var(--success); font-weight: 600;">${readinessScore}%</strong> ready for placement based on your recent activity. Let's push that number higher today.
                        </p>
                    </div>

                    <!-- 2. Performance Metrics (Existing staggered flex grid) -->
                    <div class="dashboard-grid">
                        <div class="glass-card stat-card" style="border-left-color: var(--primary);">
                            <div class="stat-icon" style="color: var(--primary); font-size: 1.5rem;"><i class="ri-task-line"></i></div>
                            <div class="stat-value" style="font-size:2.5rem; font-weight:700; margin-top:1rem; margin-bottom:0.2rem;">${app.studentMetrics.coursesCompleted || 0}</div>
                            <div class="stat-label" style="font-size:0.9rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px;">Tasks Completed</div>
                        </div>
                        <div class="glass-card stat-card" style="border-left-color: var(--secondary);">
                            <div class="stat-icon" style="color: var(--secondary); font-size: 1.5rem;"><i class="ri-time-line"></i></div>
                            <div class="stat-value" style="font-size:2.5rem; font-weight:700; margin-top:1rem; margin-bottom:0.2rem;">${app.studentMetrics.timeTaken || 0}h</div>
                            <div class="stat-label" style="font-size:0.9rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px;">Hours Invested</div>
                        </div>
                        <div class="glass-card stat-card" style="border-left-color: var(--accent);">
                            <div class="stat-icon" style="color: var(--accent); font-size: 1.5rem;"><i class="ri-focus-2-line"></i></div>
                            <div class="stat-value" style="font-size:2.5rem; font-weight:700; margin-top:1rem; margin-bottom:0.2rem;">${readinessScore}%</div>
                            <div class="stat-label" style="font-size:0.9rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px;">Average Accuracy</div>
                        </div>
                        <div class="glass-card stat-card" style="border-left-color: var(--success);">
                            <div class="stat-icon" style="color: var(--success); font-size: 1.5rem;"><i class="ri-rocket-line"></i></div>
                            <div class="stat-value text-success" style="font-size:2.5rem; font-weight:700; margin-top:1rem; margin-bottom:0.2rem;">${app.studentMetrics.bountiesCompleted || 0}</div>
                            <div class="stat-label" style="font-size:0.9rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px;">Bounties Claimed</div>
                        </div>
                    </div>

                    <div class="content-grid" style="margin-top: 6rem;">
                        
                        <!-- Main Left Column -->
                        <div class="flex-col gap-4" style="flex: 2 1 600px;">
                            
                            <!-- Recommended Next Action -->
                            <div class="glass-card" style="margin-bottom: 4rem; background: linear-gradient(90deg, rgba(99,102,241,0.05) 0%, transparent 100%); border-left: 4px solid var(--primary); padding: 2.5rem;">
                                <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; color: var(--primary); margin-bottom: 1rem;"><i class="ri-focus-fill"></i> Recommended Action</h3>
                                <h2 style="font-size: 2rem; margin-bottom: 1rem; font-weight: 500;">Master Advanced Database Indexing</h2>
                                <p style="color: var(--text-muted); margin-bottom: 2rem; font-size: 1.1rem; line-height: 1.6;">Your recent quiz results indicate a 40% gap in database optimization knowledge. This highly requested skill is required by 6 active company vacancies.</p>
                                <button class="btn btn-primary" onclick="app.navigate('roadmap', 'db_1|Database Fundamentals')" style="padding: 0.8rem 1.8rem; border-radius: 50px; font-size: 1rem;">Start Module <i class="ri-arrow-right-line" style="margin-left:0.5rem;"></i></button>
                            </div>

                            <!-- Skills Radar / Mastery -->
                            <div style="margin-bottom: 5rem;">
                                <h3 class="section-title" style="font-size: 1.3rem; font-weight: 400; border-bottom: 1px dashed var(--glass-border-hover); padding-bottom: 1rem; margin-bottom: 2rem;">Skill Mastery Breakdown</h3>
                                <div style="display: flex; flex-direction: column; gap: 1.8rem;">
                                    <div>
                                        <div style="display:flex; justify-content:space-between; margin-bottom:0.6rem; font-size: 1.05rem;"><span>Frontend Development</span> <span style="color:var(--text-muted); font-weight: 600;">92%</span></div>
                                        <div style="width:100%; height:8px; background:rgba(0,0,0,0.05); border-radius:10px; overflow:hidden;"><div style="width:92%; height:100%; background:var(--primary); border-radius:10px; transition:width 1s ease-out;"></div></div>
                                    </div>
                                    <div>
                                        <div style="display:flex; justify-content:space-between; margin-bottom:0.6rem; font-size: 1.05rem;"><span>Data Structures</span> <span style="color:var(--text-muted); font-weight: 600;">78%</span></div>
                                        <div style="width:100%; height:8px; background:rgba(0,0,0,0.05); border-radius:10px; overflow:hidden;"><div style="width:78%; height:100%; background:var(--secondary); border-radius:10px; transition:width 1s ease-out;"></div></div>
                                    </div>
                                    <div>
                                        <div style="display:flex; justify-content:space-between; margin-bottom:0.6rem; font-size: 1.05rem;"><span>Database Management</span> <span style="color:var(--text-muted); font-weight: 600;">60%</span></div>
                                        <div style="width:100%; height:8px; background:rgba(0,0,0,0.05); border-radius:10px; overflow:hidden;"><div style="width:60%; height:100%; background:var(--accent); border-radius:10px; transition:width 1s ease-out;"></div></div>
                                    </div>
                                    <div>
                                        <div style="display:flex; justify-content:space-between; margin-bottom:0.6rem; font-size: 1.05rem;"><span>System Design</span> <span style="color:var(--text-muted); font-weight: 600;">45%</span></div>
                                        <div style="width:100%; height:8px; background:rgba(0,0,0,0.05); border-radius:10px; overflow:hidden;"><div style="width:45%; height:100%; background:var(--danger); border-radius:10px; transition:width 1s ease-out;"></div></div>
                                    </div>
                                </div>
                            </div>

                            <!-- Ongoing Courses -->
                            <div>
                                <h3 class="section-title" style="font-size: 1.3rem; font-weight: 400; border-bottom: 1px dashed var(--glass-border-hover); padding-bottom: 1rem; margin-bottom: 2rem;">Resume Courses</h3>
                                <div>
                                    ${tasksHtml}
                                </div>
                            </div>
                        </div>

                        <!-- Right Sidebar Column -->
                        <div style="flex: 1 1 300px;">
                            
                            <!-- Recent Activity Feed -->
                            <div class="glass-card" style="border-left: 2px solid var(--secondary); padding-left: 2rem; margin-top: 1rem;">
                                <h3 style="font-size: 1.2rem; margin-bottom: 2.5rem; font-weight: 500;"><i class="ri-history-line" style="margin-right: 0.5rem;"></i> Recent Activity</h3>
                                
                                <div style="position: relative; border-left: 2px dashed var(--glass-border-hover); padding-left: 2rem; margin-left: 0.5rem; display: flex; flex-direction: column; gap: 3rem;">
                                    
                                    <div style="position: relative;">
                                        <div style="position: absolute; left: -2.45rem; top: 0; width: 14px; height: 14px; border-radius: 50%; background: var(--success); box-shadow: 0 0 12px var(--success);"></div>
                                        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 1px;">Just now</p>
                                        <h4 style="font-size: 1.05rem; font-weight: 600; margin: 0 0 0.4rem 0;">Evaluation Passed</h4>
                                        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.5;">You scored 93% on React Fundamentals.</p>
                                    </div>

                                    <div style="position: relative;">
                                        <div style="position: absolute; left: -2.45rem; top: 0; width: 14px; height: 14px; border-radius: 50%; background: var(--primary);"></div>
                                        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 1px;">2 hours ago</p>
                                        <h4 style="font-size: 1.05rem; font-weight: 600; margin: 0 0 0.4rem 0;">New Company Joined</h4>
                                        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.5;">Netflix has registered and posted new vacancies.</p>
                                    </div>

                                    <div style="position: relative;">
                                        <div style="position: absolute; left: -2.45rem; top: 0; width: 14px; height: 14px; border-radius: 50%; background: var(--accent);"></div>
                                        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 1px;">Yesterday</p>
                                        <h4 style="font-size: 1.05rem; font-weight: 600; margin: 0 0 0.4rem 0;">Started New Domain</h4>
                                        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.5;">You began the Cloud Computing roadmap.</p>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            `;
        },

        companyDashboard: function () {
            let topStudentsHtml = '<div class="text-center text-muted" style="padding: 2rem;">No student data available.</div>';
            if (app.companyDashboardData && app.companyDashboardData.topStudents && app.companyDashboardData.topStudents.length > 0) {
                topStudentsHtml = `
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; text-align: left; border-collapse: collapse;">
                            <thead>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Rank</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Student Name</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Department</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Accuracy</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${app.companyDashboardData.topStudents.map((s, idx) => `
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                        <td style="padding: 1rem 0.5rem;">#${idx + 1}</td>
                                        <td style="padding: 1rem 0.5rem; font-weight: bold;">${s.name}</td>
                                        <td style="padding: 1rem 0.5rem;">${s.department}</td>
                                        <td style="padding: 1rem 0.5rem; color: var(--success);">${s.accuracy_percentage}%</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }

            let applicationsHtml = '<div class="text-center text-muted" style="padding: 2rem;">No applications received yet.</div>';
            if (app.companyDashboardData && app.companyDashboardData.applications && app.companyDashboardData.applications.length > 0) {
                applicationsHtml = `
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; text-align: left; border-collapse: collapse;">
                            <thead>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Applicant</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Role</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">ATS Score</th>
                                    <th style="padding: 1rem 0.5rem; color: var(--text-muted);">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${app.companyDashboardData.applications.map(a => `
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                        <td style="padding: 1rem 0.5rem; font-weight: bold;">${a.student_name} <br><small class="text-muted">${a.department}</small></td>
                                        <td style="padding: 1rem 0.5rem;">${a.job_title}</td>
                                        <td style="padding: 1rem 0.5rem;">
                                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                                <div style="width: 100px; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden;">
                                                    <div style="width: ${a.ats_score}%; height: 100%; background: ${a.ats_score >= 60 ? 'var(--success)' : 'var(--warning)'};"></div>
                                                </div>
                                                <span style="font-size: 0.9rem;">${a.ats_score}%</span>
                                            </div>
                                        </td>
                                        <td style="padding: 1rem 0.5rem;">
                                            <span class="tag" style="background: ${a.ats_status === 'Shortlisted' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.1)'}; color: ${a.ats_status === 'Shortlisted' ? 'var(--success)' : '#fff'}; border: 1px solid ${a.ats_status === 'Shortlisted' ? 'var(--success)' : 'rgba(255,255,255,0.2)'};">
                                                ${a.ats_status}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }

            const totalStudents = app.companyDashboardData ? app.companyDashboardData.totalStudents : '--';

            return `
                <div class="page-container">
                    <div class="hero-banner" style="background-image: linear-gradient(135deg, rgba(30, 30, 30, 0.5), rgba(0, 0, 0, 0.8)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop');">
                        <div class="hero-content">
                            <h1>Company Portal</h1>
                            <p class="text-muted">Discover top talent, review innovative projects, and connect with students.</p>
                        </div>
                    </div>

                    <h2 class="section-title"><i class="ri-building-line text-warning"></i> Company Dashboard</h2>
                    <div class="dashboard-grid">
                        <div class="glass-card stat-card">
                            <div class="stat-icon" style="color: var(--warning); background: rgba(255, 255, 255, 0.05);"><i class="ri-user-star-line"></i></div>
                            <div class="stat-value">${totalStudents}</div>
                            <div class="stat-label">Registered Students</div>
                        </div>
                        <div class="glass-card stat-card">
                            <div class="stat-icon" style="color: var(--success); background: rgba(255, 255, 255, 0.05);"><i class="ri-lightbulb-flash-line"></i></div>
                            <div class="stat-value">--</div>
                            <div class="stat-label">Innovations Pitched</div>
                        </div>
                    </div>

                    <div class="glass-card mb-4" style="margin-bottom: 2rem; border-left: 4px solid var(--primary);">
                        <h3 class="section-title">Announce New Vacancy</h3>
                        <p class="text-muted" style="margin-bottom: 1.5rem;">Post a new job opening. This will automatically notify all students who are subscribed to your company.</p>
                        <form onsubmit="app.announceVacancy(event)" style="display: flex; flex-direction: column; gap: 1rem;">
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted);">Job Title</label>
                                <input type="text" id="vacancy-title" class="input-field" placeholder="e.g., Cloud Architect Intern" required style="width: 100%;">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted);">Job Description</label>
                                <textarea id="vacancy-desc" class="input-field" placeholder="Brief description of the role and responsibilities..." required style="width: 100%; min-height: 80px;"></textarea>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 0.5rem; color: var(--text-muted);">ATS Requirements (Keywords)</label>
                                <input type="text" id="vacancy-reqs" class="input-field" placeholder="e.g., AWS, Python, Kubernetes, CI/CD" required style="width: 100%;">
                            </div>
                            <button type="submit" class="btn btn-primary" style="align-self: flex-start; margin-top: 0.5rem;"><i class="ri-megaphone-line"></i> Post & Notify</button>
                        </form>
                    </div>

                    <div class="glass-card mb-4" style="margin-bottom: 2rem;">
                        <h3 class="section-title">Top Performing Students</h3>
                        <p class="text-muted" style="margin-bottom: 1.5rem;">The leaderboard of students with the highest overall readiness and accuracy.</p>
                        ${topStudentsHtml}
                    </div>

                    <div class="glass-card mb-4" style="margin-bottom: 2rem;">
                        <h3 class="section-title">ATS Shortlisting Pipeline</h3>
                        <p class="text-muted" style="margin-bottom: 1.5rem;">Resumes submitted for your job openings are automatically scanned and scored against your requirements.</p>
                        ${applicationsHtml}
                    </div>
                </div>
            `;
        },

        studentDetail: function (studentId) {
            const student = app.studentsData.find(s => s.id === studentId);
            if (!student) return '<div class="page-container">Student not found.</div>';

            const acc = app.calculateAccuracy(student.tasksCompleted, student.tasksFailed, student.timeTakenHrs);
            const readiness = app.calculateReadiness(acc, student.tasksCompleted);
            const topDomain = app.getDomainHighlight(student.domains);

            return `
                <div class="page-container">
                    <button class="btn btn-outline" style="margin-bottom: 2rem; padding: 0.5rem 1rem;" onclick="app.navigate('home')"><i class="ri-arrow-left-line"></i> Back to Dashboard</button>
                    
                    <div class="flex items-center gap-4 mb-4" style="margin-bottom: 2rem;">
                        <img src="${student.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=27272a&color=fff`}" style="width: 80px; border-radius: 50%;">
                        <div>
                            <h2 style="font-size: 2rem; margin: 0;">${student.name}</h2>
                            <p class="text-muted">${student.department} • USN: ${student.usn}</p>
                        </div>
                    </div>

                    <div class="dashboard-grid">
                        <div class="glass-card stat-card" style="border-top: 4px solid var(--primary);">
                            <div class="stat-value">${readiness}%</div>
                            <div class="stat-label">Platform Readiness Score</div>
                        </div>
                        <div class="glass-card stat-card">
                            <div class="stat-value">${acc}%</div>
                            <div class="stat-label">Calculated Accuracy</div>
                        </div>
                        <div class="glass-card stat-card">
                            <div class="stat-value"><span class="tag" style="font-size: 1rem; padding: 0.4rem 0.8rem;">${topDomain}</span></div>
                            <div class="stat-label">Highlighted Domain</div>
                        </div>
                        <div class="glass-card stat-card">
                            <div class="stat-value">${student.bountiesCompleted}</div>
                            <div class="stat-label">Bounties Completed</div>
                        </div>
                    </div>

                    <div class="content-grid" style="margin-top: 2rem;">
                        <div class="glass-card">
                            <h3 class="section-title text-sm mb-4">Raw Performance Data</h3>
                            <ul style="list-style: none;">
                                <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between;"><span>Tasks Completed</span> <strong>${student.tasksCompleted}</strong></li>
                                <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between;"><span>Tasks Failed</span> <strong>${student.tasksFailed}</strong></li>
                                <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between;"><span>Total Time Taken</span> <strong>${student.timeTakenHrs} hrs</strong></li>
                                <li style="padding: 0.75rem 0; display: flex; justify-content: space-between;"><span>Avg Time per Task</span> <strong>${(student.timeTakenHrs / (student.tasksCompleted + student.tasksFailed)).toFixed(1)} hrs</strong></li>
                            </ul>
                        </div>
                        <div class="glass-card">
                            <h3 class="section-title text-sm mb-4">Courses Undertaken</h3>
                            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                                ${student.courses.map(c => `<div style="padding: 0.5rem; background: rgba(0,0,0,0.2); border-radius: 0.25rem;">${c}</div>`).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        },

        pitchForm: function () {
            return `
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
            `;
        },

        innovation: function () {
            const isAdmin = app.currentRole === 'admin';

            const pitchBtnHtml = isAdmin
                ? ''
                : `<button class="btn btn-primary" style="margin-top: 1.5rem;" onclick="document.getElementById('pitch-modal').style.display='flex'"><i class="ri-lightbulb-flash-line"></i> Pitch an Idea</button>`;

            return `
                <div class="page-container">
                    <div class="hero-banner">
                        <div class="hero-content">
                            <h1>Innovation Hub</h1>
                            <p class="text-muted" style="font-size: 1.1rem;">A community to share startup ideas, find co-founders, and showcase college projects to top tech companies.</p>
                            ${pitchBtnHtml}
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
            `;
        },

        seekEmployment: function () {
            return `
                <div class="page-container">
                    <div class="hero-banner" style="background-image: linear-gradient(135deg, rgba(30, 30, 30, 0.7), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop');">
                        <div class="hero-content">
                            <h1>Seek Employment</h1>
                            <p class="text-muted" style="font-size: 1.1rem;">Connect with top companies hiring from our platform. Make sure your profile is ready!</p>
                        </div>
                    </div>

                    <div class="content-grid">
                        <div id="companies-container" style="width: 100%;">
                            <h2 class="section-title">Registered Companies</h2>
                            <p class="text-muted">Loading companies...</p>
                        </div>
                        
                        <div id="jobs-container" style="width: 100%; margin-top: 1rem;">
                            <!-- Jobs will be populated here -->
                        </div>
                    </div>
                </div>
            `;
        },

        events: function () {
            const isAdmin = app.currentRole === 'admin';

            const hostEventBtn = isAdmin
                ? `<div style="margin-bottom: 2rem;">
                       <button class="btn btn-primary" onclick="alert('Host New Event portal opened. You can now upload event details and registration links for your students.')">
                           <i class="ri-add-circle-line"></i> Host New Event
                       </button>
                   </div>`
                : '';

            const btn1Html = isAdmin ? `<button class="btn btn-outline" style="width: 100%;">Manage Event</button>` : `<button class="btn btn-primary" style="width: 100%;">Register Now</button>`;
            const btn2Html = isAdmin ? `<button class="btn btn-outline" style="width: 100%;">Manage Event</button>` : `<button class="btn btn-outline" style="width: 100%;">View Details</button>`;

            return `
                <div class="page-container">
                    <h2 class="section-title" style="margin-top: 1rem;"><i class="ri-calendar-event-line text-secondary"></i> Upcoming Events & Hackathons</h2>
                    
                    ${hostEventBtn}
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem;">
                        <!-- Event 1 -->
                        <div class="glass-card" style="padding: 0; overflow: hidden;">
                            <div style="height: 150px; background: #27272a; display: flex; align-items: center; justify-content: center;">
                                <h2 style="color: white; font-size: 2rem; font-weight: 800; letter-spacing: 2px;">GLOBAL HACK</h2>
                            </div>
                            <div style="padding: 1.5rem;">
                                <h3>Global Web3 Hackathon</h3>
                                <p class="text-sm text-muted" style="margin: 0.5rem 0 1rem;"><i class="ri-map-pin-line"></i> Virtual • <i class="ri-calendar-line"></i> Oct 15-17</p>
                                <p style="font-size: 0.9rem; margin-bottom: 1.5rem;">Build the next generation of decentralized applications. $50k prize pool.</p>
                                ${btn1Html}
                            </div>
                        </div>

                        <!-- Event 2 -->
                        <div class="glass-card" style="padding: 0; overflow: hidden;">
                            <div style="height: 150px; background: #3f3f46; display: flex; align-items: center; justify-content: center;">
                                <h2 style="color: white; font-size: 2rem; font-weight: 800; letter-spacing: 2px;">DEF CON<span style="font-weight: 300;">lite</span></h2>
                            </div>
                            <div style="padding: 1.5rem;">
                                <h3>Student Cyber Challenge</h3>
                                <p class="text-sm text-muted" style="margin: 0.5rem 0 1rem;"><i class="ri-map-pin-line"></i> Campus Main Hall • <i class="ri-calendar-line"></i> Nov 2</p>
                                <p style="font-size: 0.9rem; margin-bottom: 1.5rem;">CTF event for beginners and intermediate security enthusiasts.</p>
                                ${btn2Html}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        },

        task: function (subject) {
            const title = subject ? subject.charAt(0).toUpperCase() + subject.slice(1) : 'Tasks';

            const buttonHtml = app.currentRole === 'company'
                ? `<button class="btn btn-outline" disabled>Company View</button>`
                : `<button class="btn btn-primary">Start</button>`;

            return `
                <div class="page-container">
                    <button class="btn btn-outline" style="margin-bottom: 2rem; padding: 0.5rem 1rem;" onclick="app.navigate('tasks')"><i class="ri-arrow-left-line"></i> Back to Tasks</button>
                    <h2 class="section-title"><i class="ri-book-open-line text-primary"></i> ${title} Modules</h2>
                    <div class="glass-card">
                        <p class="text-muted">Displaying specialized curriculum for ${title}. (Placeholder content)</p>
                        <br>
                        <div class="list-item">
                            <div class="list-info">
                                <h4>Introduction to ${title}</h4>
                                <p>Beginner • 4 Hours</p>
                            </div>
                            ${buttonHtml}
                        </div>
                        <div class="list-item">
                            <div class="list-info">
                                <h4>Advanced Concepts</h4>
                                <p>Intermediate • 8 Hours</p>
                            </div>
                            <button class="btn btn-outline"><i class="ri-lock-line"></i> Locked</button>
                        </div>
                    </div>
                </div>
            `;
        },

        profile: function () {
            if (app.currentRole === 'company') {
                return `<div class="page-container"><h2>Company Profile: ${app.currentUser.company_name}</h2></div>`;
            }
            return `
                <div class="page-container">
                    <h2 class="section-title">Student Profile</h2>
                    <div class="content-grid">
                        <div class="glass-card">
                            <div class="flex items-center gap-4 mb-4" style="margin-bottom: 2rem;">
                                <img src="${app.getAvatarUrl()}" style="border-radius: 50%; width: 100px; height: 100px; object-fit: cover;" id="profile-page-avatar">
                                <div>
                                    <h3 style="font-size: 1.5rem;">${app.currentUser.name}</h3>
                                    <p class="text-muted">${app.currentUser.department} • ${app.currentUser.usn}</p>
                                    <div class="flex gap-2">
                                        <input type="file" id="avatar-upload" accept="image/*" style="display: none;" onchange="app.uploadAvatar(event)">
                                        <button class="btn btn-outline" style="margin-top: 0.5rem; padding: 0.25rem 0.75rem; font-size: 0.85rem;" onclick="document.getElementById('avatar-upload').click()">Edit Photo</button>
                                        ${app.currentUser.avatar_url ? `<button class="btn btn-outline" style="margin-top: 0.5rem; padding: 0.25rem 0.75rem; font-size: 0.85rem; color: #ef4444; border-color: #ef4444;" onclick="app.removeAvatar()">Remove Photo</button>` : ''}
                                    </div>
                                </div>
                            </div>
                            
                            <h4 style="margin-bottom: 1rem;">Personal Details</h4>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <div>
                                    <label class="text-muted text-sm">USN</label>
                                    <div style="padding: 0.5rem; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 0.25rem; margin-top: 0.25rem;">${app.currentUser.usn}</div>
                                </div>
                                <div>
                                    <label class="text-muted text-sm">Department</label>
                                    <div style="padding: 0.5rem; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 0.25rem; margin-top: 0.25rem;">${app.currentUser.department}</div>
                                </div>
                            </div>
                            <button class="btn btn-outline" style="margin-top: 1rem; padding: 0.25rem 0.75rem; font-size: 0.85rem;" onclick="app.editProfileDetails()">Edit Profile Details</button>

                            <!-- Resume Trigger -->
                            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--glass-border);">
                                <h4 style="margin-bottom: 1rem;">Resume Builder</h4>
                                <p class="text-muted text-sm mb-4" style="margin-bottom: 1.5rem;">Select what sections to include in your auto-generated resume.</p>
                                
                                <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem;">
                                    <label style="display: flex; align-items: center; gap: 0.5rem;"><input type="checkbox" id="res-chk-courses" checked> Include Courses Completed</label>
                                    <label style="display: flex; align-items: center; gap: 0.5rem;"><input type="checkbox" id="res-chk-metrics" checked> Include Performance Metrics (Accuracy, Speed)</label>
                                    <label style="display: flex; align-items: center; gap: 0.5rem;"><input type="checkbox" id="res-chk-hackathons" checked> Include Hackathon Participations</label>
                                </div>
                                
                                <div class="flex gap-2">
                                    <button class="btn btn-primary" onclick="app.previewResume()"><i class="ri-file-add-line"></i> Create / Update Resume</button>
                                    <button class="btn btn-outline" onclick="app.exportResumePDF()"><i class="ri-download-line"></i> Export PDF</button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="flex-col gap-4">
                            <div class="glass-card">
                                <h4>My Stats</h4>
                                <ul style="list-style: none; margin-top: 1rem;">
                                    <li style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;"><span>Courses</span> <strong>${app.studentMetrics.coursesCompleted}</strong></li>
                                    <li style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;"><span>Time</span> <strong>${app.studentMetrics.timeTaken}</strong></li>
                                    <li style="margin-bottom: 0.5rem; display: flex; justify-content: space-between;"><span>Accuracy</span> <strong>${app.studentMetrics.accuracy}</strong></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Resume Preview Modal -->
                <div id="resume-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 1000; justify-content: center; align-items: center; padding: 1rem; overflow-y: auto;">
                    <div class="glass-card" style="width: 100%; max-width: 800px; padding: 2rem; position: relative;">
                        <button onclick="document.getElementById('resume-modal').style.display='none'" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">&times;</button>
                        <h2 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">Resume Preview</h2>
                        <div style="background: white; color: black; padding: 2rem; border-radius: 0.5rem; overflow-y: auto; max-height: 60vh;" id="resume-preview-content">
                            <!-- Generated resume goes here -->
                        </div>
                        <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                            <button class="btn btn-outline" onclick="document.getElementById('resume-modal').style.display='none'">Close</button>
                            <button class="btn btn-primary" onclick="app.exportResumePDF(true)"><i class="ri-download-line"></i> Download PDF</button>
                        </div>
                    </div>
                </div>
            `;
        }
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    const savedRole = localStorage.getItem('dayzer0_role');
    const savedUser = localStorage.getItem('dayzer0_user');

    if (savedRole && savedUser) {
        app.currentRole = savedRole;
        app.currentUser = JSON.parse(savedUser);

        // Restore UI state
        document.getElementById('current-role-badge').innerText = app.currentRole.charAt(0).toUpperCase() + app.currentRole.slice(1);
        document.getElementById('profile-role').innerText = app.currentRole === 'student' ? 'Student Account' : 'Company Account';
        const displayName = app.currentRole === 'student' ? app.currentUser.name : app.currentUser.company_name;
        const avatarUrl = app.currentRole === 'student'
            ? app.getAvatarUrl(app.currentUser, app.currentRole)
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(app.currentUser.company_name)}&background=10b981&color=fff`;
        document.getElementById('profile-img').src = avatarUrl;
        document.getElementById('profile-name').innerText = displayName;

        const API_BASE = '/api';
        try {
            if (app.currentRole === 'student') {
                const metricsRes = await fetch(`${API_BASE}/dashboard/student/${app.currentUser.id}`);
                if (metricsRes.ok) {
                    const metricsData = await metricsRes.json();
                    app.studentMetrics = {
                        coursesCompleted: metricsData.student.courses_completed || 0,
                        timeTaken: (metricsData.student.time_taken_hrs || 0) + ' hrs',
                        accuracy: (metricsData.student.accuracy_percentage || 0) + '%',
                        learningSpeed: 'Normal'
                    };
                }
            } else if (app.currentRole === 'company') {
                const companyRes = await fetch(`${API_BASE}/dashboard/company/${app.currentUser.id}`);
                if (companyRes.ok) {
                    app.companyDashboardData = await companyRes.json();
                }
            }
        } catch (err) {
            console.error('Failed to fetch data on load', err);
        }

        app.updateNavForRole();
        app.navigate('home');
        if (app.loadNotifications) {
            app.loadNotifications();
            setInterval(() => app.loadNotifications(), 15000);
        }
    } else {
        app.navigate('login');
    }
});