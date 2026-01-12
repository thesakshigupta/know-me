// Portfolio Data for Sakshi Gupta

export const personalInfo = {
    name: "Sakshi Gupta",
    title: "Frontend Developer",
    tagline: "Crafting Beautiful & Performant Web Experiences",
    email: "sakshisatya2311@gmail.com",
    location: "Hariharganj, Jharkhand",
    github: "https://github.com/thesakshigupta",
    linkedin: "https://www.linkedin.com/in/webdevelopersakshigupta/",
};

export const aboutMe = {
    description: `Computer Science Engineering student with hands-on experience in frontend web development using JavaScript and React.js. Passionate about building clean, reusable UI components and turning product ideas into user-friendly interfaces.`,
    highlights: [
        "Frontend Development Expert",
        "React.js & JavaScript",
        "UI/UX Focused",
        "Performance Optimized"
    ]
};

export const projects = [
    {
        id: 1,
        title: "React Dashboard",
        description: "A modern web application with reusable UI components, responsive layouts, and clean design architecture.",
        technologies: ["React.js", "JavaScript", "Tailwind CSS"],
        github: "https://github.com/thesakshigupta/react-dashboard",
        liveDemo: "#",
        image: "/project-1.jpg",
        featured: true
    },
    {
        id: 2,
        title: "Task Manager",
        description: "Interactive task management application with vanilla JavaScript featuring modular code structure and state management.",
        technologies: ["JavaScript", "HTML", "CSS"],
        github: "https://github.com/thesakshigupta",
        liveDemo: "#",
        image: "/project-2.jpg",
        featured: true
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "Modern, responsive portfolio with 3D elements, smooth animations, and glassmorphism design.",
        technologies: ["Next.js", "React", "Framer Motion"],
        github: "https://github.com/thesakshigupta/know-me",
        liveDemo: "#",
        image: "/project-3.jpg",
        featured: false
    }
];

export const techStack = {
    frontend: [
        { name: "React.js", icon: "FaReact", color: "#61DAFB" },
        { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
        { name: "HTML5", icon: "FaHtml5", color: "#E34F26" },
        { name: "CSS3", icon: "FaCss3Alt", color: "#1572B6" },
        { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" }
    ],
    languages: [
        { name: "Python", icon: "FaPython", color: "#3776AB" },
        { name: "Java", icon: "FaJava", color: "#ED8B00" },
        { name: "C", icon: "SiC", color: "#A8B9CC" },
        { name: "SQL", icon: "SiMysql", color: "#4479A1" }
    ],
    tools: [
        { name: "Git", icon: "FaGitAlt", color: "#F05032" },
        { name: "GitHub", icon: "FaGithub", color: "#ffffff" },
        { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
        { name: "Linux", icon: "FaLinux", color: "#FCC624" },
        { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
    ]
};

export const experience = [
    {
        id: 1,
        title: "Internship on Industrial Automation Using IoT",
        company: "Jharkhand Government Tool Room, Ranchi",
        location: "Tatisilwai Industrial Area, Ranchi",
        period: "Dec 2023 - Jan 2024",
        highlights: [
            "Designed and implemented an Arduino-based traffic light control system",
            "Developed an RFID-based access control prototype",
            "Built multiple IoT prototypes integrating sensors and controllers"
        ]
    },
    {
        id: 2,
        title: "Internship on Computer Hardware",
        company: "University Polytechnic, BIT Mesra",
        location: "Ranchi, India",
        period: "Jan 2024 - Feb 2024",
        highlights: [
            "Learned fundamentals of computer hardware components and assembly",
            "Practiced troubleshooting, maintenance, and basic repair techniques"
        ]
    }
];

export const education = [
    {
        id: 1,
        degree: "B.Tech - Computer Science and Engineering",
        institution: "JBIT, Maharshi Dayanand University, Rohtak",
        location: "Faridabad, Haryana",
        period: "Sept 2024 – Pursuing",
        score: null
    },
    {
        id: 2,
        degree: "Diploma - Computer Engineering",
        institution: "Birla Institute of Technology Mesra, Ranchi",
        location: "BIT Road, Ranchi",
        period: "Aug 2021 – Jun 2024",
        score: "CGPA: 8.28"
    },
    {
        id: 3,
        degree: "10th Standard",
        institution: "Stronnat High School, Kokro",
        location: "Kokro, Hariharganj",
        period: "Apr 2020 – Jul 2021",
        score: "85.40%"
    }
];

export const workshops = [
    {
        title: "Advanced Excel Workshop",
        organization: "Ira Skills (MSME Registered)",
        date: "Aug 2025",
        duration: "3 Hours"
    },
    {
        title: "Industrial Robotics and IoT",
        organization: "Skyy Rider Institutions (Virtual)",
        date: "Feb 2022",
        duration: "1 Day"
    },
    {
        title: "Sensors and Actuators",
        organization: "Skyy Rider Institutions (Virtual)",
        date: "Mar 2022",
        duration: "2 Days"
    },
    {
        title: "Suspension System",
        organization: "Skyy Rider Institutions (Virtual)",
        date: "Mar 2022",
        duration: "2 Days"
    }
];

export const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" }
];
