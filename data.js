// ======================================================
// CAMPUSX - STUDENT & OPPORTUNITY DATA
// Mock dataset for hackathon prototype
// ======================================================


// ======================================================
// 15 STUDENTS
// ======================================================

const students = [

    {
        id: "STU001",
        name: "Rohit Raj Sahoo",
        year: 2,
        branch: "CSE",
        avatar: "AR",

        skills: {
            "Python": 90,
            "Machine Learning": 85,
            "Data Analysis": 82,
            "SQL": 78,
            "Git": 80
        },

        interests: [
            "Artificial Intelligence",
            "Machine Learning",
            "Data Science"
        ],

        preferredRoles: [
            "ML Developer",
            "Data Analyst"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Python",
            "SQL"
        ],

        wantsToLearn: [
            "Deep Learning",
            "Cloud Computing"
        ],

        portfolio: [
            "AI Study Assistant",
            "Student Performance Predictor"
        ],

        evidence: {
            github: true,
            certificates: 3,
            projects: 4,
            endorsements: 8
        },

        collaborationScore: 91,

        verified: true
    },


    {
        id: "STU002",
        name: "Riya Sharma",
        year: 2,
        branch: "CSE",
        avatar: "RS",

        skills: {
            "UI/UX": 92,
            "Figma": 95,
            "Graphic Design": 88,
            "Prototyping": 91,
            "HTML": 70
        },

        interests: [
            "Design",
            "Product Design",
            "Startups"
        ],

        preferredRoles: [
            "UI/UX Designer",
            "Product Designer"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Figma",
            "UI Design"
        ],

        wantsToLearn: [
            "React",
            "Frontend Development"
        ],

        portfolio: [
            "Campus App Redesign",
            "Mental Health App UI"
        ],

        evidence: {
            github: false,
            certificates: 4,
            projects: 6,
            endorsements: 12
        },

        collaborationScore: 94,

        verified: true
    },


    {
        id: "STU003",
        name: "Kabir Mehta",
        year: 3,
        branch: "CSE",
        avatar: "KM",

        skills: {
            "JavaScript": 88,
            "React": 91,
            "HTML": 95,
            "CSS": 92,
            "Git": 86
        },

        interests: [
            "Web Development",
            "Frontend",
            "Startups"
        ],

        preferredRoles: [
            "Frontend Developer",
            "React Developer"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        wantsToLearn: [
            "Node.js",
            "System Design"
        ],

        portfolio: [
            "E-Commerce Website",
            "College Event Portal"
        ],

        evidence: {
            github: true,
            certificates: 2,
            projects: 7,
            endorsements: 10
        },

        collaborationScore: 89,

        verified: true
    },


    {
        id: "STU004",
        name: "Aditya Kumar",
        year: 2,
        branch: "CSE",
        avatar: "AK",

        skills: {
            "Node.js": 90,
            "Express": 86,
            "MongoDB": 88,
            "REST API": 91,
            "Firebase": 82
        },

        interests: [
            "Backend Development",
            "Cloud",
            "APIs"
        ],

        preferredRoles: [
            "Backend Developer",
            "API Developer"
        ],

        availability: [
            "Weekend",
            "Afternoon"
        ],

        canTeach: [
            "Node.js",
            "MongoDB"
        ],

        wantsToLearn: [
            "AWS",
            "Docker"
        ],

        portfolio: [
            "College Attendance API",
            "Chat Application Backend"
        ],

        evidence: {
            github: true,
            certificates: 3,
            projects: 5,
            endorsements: 9
        },

        collaborationScore: 93,

        verified: true
    },


    {
        id: "STU005",
        name: "Sneha Patel",
        year: 3,
        branch: "CSE",
        avatar: "SP",

        skills: {
            "Python": 80,
            "Data Science": 88,
            "Pandas": 91,
            "SQL": 84,
            "Power BI": 86
        },

        interests: [
            "Data Science",
            "Business Analytics",
            "AI"
        ],

        preferredRoles: [
            "Data Analyst",
            "Data Scientist"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Pandas",
            "Data Visualization"
        ],

        wantsToLearn: [
            "Machine Learning",
            "Tableau"
        ],

        portfolio: [
            "Campus Placement Dashboard",
            "Student Analytics System"
        ],

        evidence: {
            github: true,
            certificates: 5,
            projects: 5,
            endorsements: 11
        },

        collaborationScore: 87,

        verified: true
    },


    {
        id: "STU006",
        name: "Dev Malhotra",
        year: 2,
        branch: "CSE",
        avatar: "DM",

        skills: {
            "Java": 89,
            "Spring Boot": 82,
            "MySQL": 88,
            "Backend": 86,
            "Git": 80
        },

        interests: [
            "Backend",
            "Enterprise Software",
            "Databases"
        ],

        preferredRoles: [
            "Backend Developer"
        ],

        availability: [
            "Evening"
        ],

        canTeach: [
            "Java",
            "SQL"
        ],

        wantsToLearn: [
            "Microservices",
            "AWS"
        ],

        portfolio: [
            "Library Management System",
            "Online Examination Portal"
        ],

        evidence: {
            github: true,
            certificates: 2,
            projects: 4,
            endorsements: 7
        },

        collaborationScore: 85,

        verified: true
    },


    {
        id: "STU007",
        name: "Ananya Singh",
        year: 1,
        branch: "CSE",
        avatar: "AS",

        skills: {
            "C": 85,
            "Python": 72,
            "HTML": 76,
            "CSS": 73,
            "Canva": 90
        },

        interests: [
            "Web Development",
            "Design",
            "Hackathons"
        ],

        preferredRoles: [
            "Frontend Developer",
            "Designer"
        ],

        availability: [
            "Weekend"
        ],

        canTeach: [
            "Canva",
            "Basic C"
        ],

        wantsToLearn: [
            "JavaScript",
            "Figma"
        ],

        portfolio: [
            "College Club Website",
            "Event Poster Collection"
        ],

        evidence: {
            github: true,
            certificates: 1,
            projects: 3,
            endorsements: 5
        },

        collaborationScore: 82,

        verified: true
    },


    {
        id: "STU008",
        name: "Rahul Verma",
        year: 3,
        branch: "CSE",
        avatar: "RV",

        skills: {
            "Python": 94,
            "TensorFlow": 88,
            "Deep Learning": 86,
            "OpenCV": 82,
            "NLP": 80
        },

        interests: [
            "AI",
            "Computer Vision",
            "Robotics"
        ],

        preferredRoles: [
            "AI Developer",
            "ML Engineer"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Python",
            "Machine Learning"
        ],

        wantsToLearn: [
            "Generative AI",
            "MLOps"
        ],

        portfolio: [
            "Face Recognition System",
            "AI Attendance System"
        ],

        evidence: {
            github: true,
            certificates: 6,
            projects: 8,
            endorsements: 15
        },

        collaborationScore: 96,

        verified: true
    },


    {
        id: "STU009",
        name: "Meera Joshi",
        year: 2,
        branch: "ECE",
        avatar: "MJ",

        skills: {
            "Arduino": 90,
            "IoT": 87,
            "C++": 82,
            "Sensors": 88,
            "Embedded Systems": 84
        },

        interests: [
            "IoT",
            "Robotics",
            "Hardware"
        ],

        preferredRoles: [
            "IoT Developer",
            "Hardware Developer"
        ],

        availability: [
            "Weekend"
        ],

        canTeach: [
            "Arduino",
            "IoT"
        ],

        wantsToLearn: [
            "Python",
            "Computer Vision"
        ],

        portfolio: [
            "Smart Parking System",
            "IoT Plant Monitor"
        ],

        evidence: {
            github: true,
            certificates: 3,
            projects: 6,
            endorsements: 9
        },

        collaborationScore: 90,

        verified: true
    },


    {
        id: "STU010",
        name: "Ishita Roy",
        year: 2,
        branch: "CSE",
        avatar: "IR",

        skills: {
            "Content Writing": 92,
            "Social Media": 90,
            "Marketing": 85,
            "Communication": 94,
            "Canva": 88
        },

        interests: [
            "Marketing",
            "Content",
            "Startups"
        ],

        preferredRoles: [
            "Marketing",
            "Content Strategist"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Content Writing",
            "Social Media"
        ],

        wantsToLearn: [
            "Product Management",
            "Analytics"
        ],

        portfolio: [
            "College Fest Campaign",
            "Student Startup Campaign"
        ],

        evidence: {
            github: false,
            certificates: 4,
            projects: 5,
            endorsements: 13
        },

        collaborationScore: 95,

        verified: true
    },


    {
        id: "STU011",
        name: "Arjun Nair",
        year: 3,
        branch: "CSE",
        avatar: "AN",

        skills: {
            "Cybersecurity": 91,
            "Linux": 88,
            "Networking": 85,
            "Python": 79,
            "Ethical Hacking": 87
        },

        interests: [
            "Cybersecurity",
            "Networking",
            "Ethical Hacking"
        ],

        preferredRoles: [
            "Security Analyst",
            "Cybersecurity Developer"
        ],

        availability: [
            "Evening"
        ],

        canTeach: [
            "Linux",
            "Networking"
        ],

        wantsToLearn: [
            "Cloud Security",
            "Digital Forensics"
        ],

        portfolio: [
            "Network Vulnerability Scanner",
            "Secure Login System"
        ],

        evidence: {
            github: true,
            certificates: 5,
            projects: 4,
            endorsements: 8
        },

        collaborationScore: 88,

        verified: true
    },


    {
        id: "STU012",
        name: "Nisha Kapoor",
        year: 1,
        branch: "CSE",
        avatar: "NK",

        skills: {
            "Figma": 87,
            "UI/UX": 84,
            "HTML": 78,
            "CSS": 81,
            "Illustrator": 82
        },

        interests: [
            "UI/UX",
            "Graphic Design",
            "Creative Technology"
        ],

        preferredRoles: [
            "UI Designer",
            "Graphic Designer"
        ],

        availability: [
            "Weekend",
            "Afternoon"
        ],

        canTeach: [
            "Illustrator",
            "Figma"
        ],

        wantsToLearn: [
            "React",
            "JavaScript"
        ],

        portfolio: [
            "Food Delivery UI",
            "College Society Branding"
        ],

        evidence: {
            github: false,
            certificates: 2,
            projects: 5,
            endorsements: 7
        },

        collaborationScore: 86,

        verified: true
    },


    {
        id: "STU013",
        name: "Karan Shah",
        year: 3,
        branch: "CSE",
        avatar: "KS",

        skills: {
            "React Native": 88,
            "Flutter": 84,
            "Dart": 82,
            "Firebase": 86,
            "JavaScript": 80
        },

        interests: [
            "Mobile Development",
            "Startups",
            "App Development"
        ],

        preferredRoles: [
            "Mobile Developer"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Flutter",
            "Firebase"
        ],

        wantsToLearn: [
            "React",
            "AI"
        ],

        portfolio: [
            "Campus Navigation App",
            "Expense Tracker"
        ],

        evidence: {
            github: true,
            certificates: 3,
            projects: 6,
            endorsements: 10
        },

        collaborationScore: 92,

        verified: true
    },


    {
        id: "STU014",
        name: "Pooja Das",
        year: 2,
        branch: "CSE",
        avatar: "PD",

        skills: {
            "JavaScript": 78,
            "React": 76,
            "Node.js": 74,
            "MongoDB": 72,
            "Git": 80
        },

        interests: [
            "Full Stack",
            "Web Development",
            "Open Source"
        ],

        preferredRoles: [
            "Full Stack Developer"
        ],

        availability: [
            "Weekend"
        ],

        canTeach: [
            "Git",
            "JavaScript"
        ],

        wantsToLearn: [
            "System Design",
            "Docker"
        ],

        portfolio: [
            "Task Management App",
            "College Notes Platform"
        ],

        evidence: {
            github: true,
            certificates: 2,
            projects: 4,
            endorsements: 6
        },

        collaborationScore: 84,

        verified: true
    },


    {
        id: "STU015",
        name: "Vihaan Gupta",
        year: 2,
        branch: "CSE",
        avatar: "VG",

        skills: {
            "Python": 82,
            "Blockchain": 79,
            "Solidity": 76,
            "JavaScript": 81,
            "Web3": 75
        },

        interests: [
            "Blockchain",
            "Web3",
            "FinTech"
        ],

        preferredRoles: [
            "Blockchain Developer",
            "Web3 Developer"
        ],

        availability: [
            "Evening",
            "Weekend"
        ],

        canTeach: [
            "Blockchain",
            "Solidity"
        ],

        wantsToLearn: [
            "AI",
            "Cybersecurity"
        ],

        portfolio: [
            "Blockchain Voting System",
            "Crypto Wallet Prototype"
        ],

        evidence: {
            github: true,
            certificates: 4,
            projects: 5,
            endorsements: 8
        },

        collaborationScore: 89,

        verified: true
    }

];


// ======================================================
// 5 OPPORTUNITY RADAR ITEMS
// ======================================================

const opportunities = [

    {
        id: "OPP001",

        title: "AI Campus Innovation Hackathon",

        type: "Hackathon",

        organizer: "Campus Innovation Network",

        date: "September 12, 2026",

        deadline: "September 5, 2026",

        mode: "Online + Campus",

        teamSize: "3-5 members",

        prize: "₹1,00,000",

        skills: [
            "Python",
            "AI",
            "Machine Learning",
            "Web Development"
        ],

        eligibility: "College Students",

        matchScore: 94,

        description:
            "Build AI-powered solutions for real problems faced by students and educational institutions.",

        tags: [
            "AI",
            "Education",
            "Innovation"
        ]
    },


    {
        id: "OPP002",

        title: "Frontend Developer Internship",

        type: "Internship",

        organizer: "TechNova Labs",

        date: "September 20, 2026",

        deadline: "September 8, 2026",

        mode: "Remote",

        teamSize: "Individual",

        stipend: "₹15,000/month",

        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React"
        ],

        eligibility: "1st-3rd Year Students",

        matchScore: 91,

        description:
            "Work with a product team to build modern interfaces for an education technology platform.",

        tags: [
            "Frontend",
            "React",
            "EdTech"
        ]
    },


    {
        id: "OPP003",

        title: "National Student Startup Challenge",

        type: "Competition",

        organizer: "Student Entrepreneurship Forum",

        date: "October 3, 2026",

        deadline: "September 22, 2026",

        mode: "Hybrid",

        teamSize: "2-4 members",

        prize: "₹2,50,000",

        skills: [
            "Innovation",
            "Business",
            "Technology",
            "Presentation"
        ],

        eligibility: "College Students",

        matchScore: 88,

        description:
            "Present technology-driven startup ideas and compete for funding and mentorship.",

        tags: [
            "Startup",
            "Business",
            "Innovation"
        ]
    },


    {
        id: "OPP004",

        title: "CyberShield Student CTF",

        type: "Cybersecurity Event",

        organizer: "CyberShield Community",

        date: "September 27, 2026",

        deadline: "September 24, 2026",

        mode: "Online",

        teamSize: "2-4 members",

        prize: "₹75,000",

        skills: [
            "Cybersecurity",
            "Linux",
            "Networking",
            "Python"
        ],

        eligibility: "Students",

        matchScore: 86,

        description:
            "Solve real-world security challenges involving web security, cryptography and networking.",

        tags: [
            "Cybersecurity",
            "CTF",
            "Networking"
        ]
    },


    {
        id: "OPP005",

        title: "Design for Impact Challenge",

        type: "Design Challenge",

        organizer: "Future Design Collective",

        date: "October 10, 2026",

        deadline: "September 30, 2026",

        mode: "Online",

        teamSize: "1-3 members",

        prize: "₹50,000",

        skills: [
            "UI/UX",
            "Figma",
            "Graphic Design",
            "Product Design"
        ],

        eligibility: "College Students",

        matchScore: 89,

        description:
            "Design a digital product that solves an accessibility or student-life problem.",

        tags: [
            "UI/UX",
            "Design",
            "Accessibility"
        ]
    }

];


// ======================================================
// EXPORT DATA
// ======================================================

// If using normal HTML + JavaScript
// keep these variables available globally.

console.log("CampusX student data loaded:", students.length);
console.log("CampusX opportunities loaded:", opportunities.length);