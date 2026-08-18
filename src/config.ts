export const config = {
    developer: {
        name: "Garvit",
        fullName: "Garvit ",
        title: "Software Engineer — Full-Stack Enthusiast",
        description: "CS graduate who ships full-stack apps and computer vision systems end-to-end, from architecture to deployment. Comfortable across the stack, with a growing focus on real-time computer vision."
    },
    social: {
        github: "garvitt14",
        email: "garvitthakur13@gmail.com",
        location: "Mathura, India",
        resumeUrl: "/resume.pdf"
    },
    about: {
        title: "About Me",
        description: "I'm a B.Tech graduate and aspiring software developer with a passion for building practical, user-focused web applications. I enjoy working across the full stack, exploring AI-powered solutions, and turning ideas into functional products. I'm always learning, building, and looking for opportunities to grow as a developer."
    },
    experiences: [
        {
            position: "Software Developer Intern",
            company: "KVCH",
            period: "Jun 2024 - Aug 2024",
            location: "New Delhi (Remote)",
            description: "Delivered a responsive e-commerce platform end-to-end, translating business requirements into production-ready frontend code under a real deadline.",
            responsibilities: [
                "Built product catalogue, dynamic cart, and checkout flow from scratch",
                "Maintained clean, modular JavaScript with Git discipline (feature branches, meaningful commits)",
                "Closed the gap between academic DSA and applied engineering by solving structured DBMS/algorithm problems in a professional setting"
            ],
            technologies: ["JavaScript", "HTML/CSS", "Git", "DBMS"]
        },
        {
            position: "B.Tech in Computer Science",
            company: "GLA University, Mathura",
            period: "Aug 2022 - Jun 2026",
            location: "Mathura, India",
            description: "CGPA: 6.8 / 10. Coursework spanning core CS fundamentals alongside active project-building outside the classroom.",
            responsibilities: [
                "Data Structures & Algorithms",
                "Operating Systems",
                "DBMS",
                "Computer Networks",
                "Object-Oriented Programming"
            ],
            technologies: ["Java", "Python", "JavaScript", "DSA"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Job Application Tracker",
            category: "Full-Stack",
            technologies: "React, Node.js, Express, MongoDB, JWT",
            image: "/images/project-1.jpg",
            description: "Full-stack productivity tool that moves job applications through a custom hiring pipeline — Applied → Screening → Interview → Offer. Sole developer: JWT-secured REST API, React dashboard with live stats, MongoDB schemas modeled around real hiring workflows.",
            link: "https://job-trackert.vercel.app"
        },
        {
            id: 2,
            title: "GesturePresenter",
            category: "Computer Vision",
            technologies: "Python, MediaPipe, OpenCV, Flask, pyautogui",
            image: "/images/project-2.jpg",
            description: "Replaces hardware clickers entirely — maps 6 hand gestures to live PowerPoint controls using pure geometry on MediaPipe's 21 hand landmarks. Sub-100ms response, zero model training, 3 stacked reliability layers to eliminate false positives.",
            link: "https://garvitt14.github.io/Gesturepresenter/"
        }
    ],
    contact: {
        email: "garvitthakur13@gmail.com",
        github: "https://github.com/garvitt14",
        linkedin: "https://www.linkedin.com/in/garvit-%E2%80%8E-337279309/"
    },
    skills: {
        develop: {
            title: "FULL-STACK DEV",
            description: "Building end-to-end web applications",
            details: "Building responsive, production-ready web applications using React, Node.js, Express, and MongoDB. Comfortable owning a feature from database schema through deployed UI.",
            tools: ["React", "Node.js", "Express", "MongoDB", "SQL", "REST APIs", "JWT", "Firebase", "Git"]
        },
        design: {
            title: "COMPUTER VISION",
            description: "Real-time CV and ML systems",
            details: "Building real-time computer vision pipelines with MediaPipe and OpenCV, and exploring model training with TensorFlow and Keras. Focused on systems that run fast and reliably, not just accurately.",
            tools: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "Keras", "Flask", "pyautogui"]
        }
    }
};
