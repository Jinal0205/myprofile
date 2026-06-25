import { Education, Experience, SkillCategory, Project, Certification, Achievement } from "./types";

export const educations: Education[] = [
  {
    id: "edu-1",
    degree: "Bachelor of Computer Applications",
    institution: "Kadi Sarva Vishwavidyalaya",
    period: "2023 – 2026",
    details: "",
    grade: "9+ CGPA across all sem",
    highlight: true
  },
  {
    id: "edu-2",
    degree: "Data Analytics Program",
    institution: "Adani Skill Development Center",
    period: "2026 – Present",
    details: "Immersive training program covering advanced analytical techniques integrated with state-of-the-art Artificial Intelligence paradigms to uncover actionable intelligence.",
    grade: "Learning Data Analytics integrated with AI"
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Frontend Development Intern",
    company: "Praxware Technologies",
    period: "120-Hour Intensive Internship",
    responsibilities: [
      "Collaborated on real-world development tasks using HTML, CSS, JavaScript, and Bootstrap.",
      "Learned frontend development best practices, structural clean-coding habits, and semantic markup."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "skills-ai",
    title: "Artificial Intelligence & Automation",
    skills: [
      { name: "Google Gemini", percentage: 90 },
      { name: "Prompt Engineering", percentage: 95 },
      { name: "Generative AI", percentage: 85 },
      { name: "AI Agents", percentage: 80 },
      { name: "RAG Applications", percentage: 80 },
      { name: "n8n Automation", percentage: 85 }
    ]
  },
  {
    id: "skills-data",
    title: "Data Analytics & AI",
    skills: [
      { name: "Data Analytics", percentage: 88 },
      { name: "SQL", percentage: 85 },
      { name: "AI-Powered Analytics", percentage: 80 },
      { name: "Data Interpretation", percentage: 85 },
      { name: "Data Visualization", percentage: 90 },
      { name: "Business Insights Generation", percentage: 82 }
    ]
  },
  {
    id: "skills-prog",
    title: "Programming",
    skills: [
      { name: "Python", percentage: 85 },
      { name: "JavaScript", percentage: 88 }
    ]
  },
  {
    id: "skills-web",
    title: "Web Development & Tools",
    skills: [
      { name: "HTML5 & CSS3", percentage: 95 },
      { name: "Bootstrap & Tailwind", percentage: 92 },
      { name: "Responsive UI/UX Design", percentage: 90 },
      { name: "Git & GitHub", percentage: 85 },
      { name: "VS Code & Debugging", percentage: 90 }
    ]
  },
  {
    id: "skills-learning",
    title: "Currently Learning & Exploring",
    skills: [
      { name: "AI-Powered Data Analysis", percentage: 90 },
      { name: "Machine Learning Fundamentals", percentage: 65 },
      { name: "Advanced SQL Queries", percentage: 80 },
      { name: "Django & REST APIs", percentage: 70 }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "proj-mogalkrupa",
    title: "MogalKrupa Restaurant Website",
    description: "A premium, fully responsive restaurant website for authentic Gujarati Kathiyawadi dining, crafted fully using AI-assisted development workflows and automated design systems. Experience the fluid layout and live reservation features at mogalkruparestaurant.vercel.app.",
    features: [],
    techStack: ["AI-Assisted Dev", "AI Prompting", "Vercel", "Responsive Design", "Interactive UX"],
    liveUrl: "https://mogalkruparestaurant.vercel.app/",
    githubUrl: "https://github.com/Jinal0205",
    isFeatured: true,
    imageAlt: "MogalKrupa Gujarati Kathiyawadi Restaurant Interface Preview"
  },
  {
    id: "proj-agent",
    title: "AI-Powered Restaurant Support Agent",
    description: "An advanced RAG-based customer support assistant integrating Google Gemini and n8n workflows to handle reservation scheduling and ingredient lookups. View the full automation pipeline and source code repository at github.com/Jinal0205.",
    features: [],
    techStack: ["Google Gemini", "n8n", "Prompt Engineering", "RAG Systems", "Automation Flows"],
    githubUrl: "https://github.com/Jinal0205",
    isFeatured: false,
    imageAlt: "n8n and Google Gemini workflow pipeline for AI Restaurant Agent"
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "Generative AI Mastermind",
    issuer: "Industry Accredited"
  },
  {
    id: "cert-2",
    name: "AI Fundamentals & Ecosystem Mastery",
    issuer: "Specialized Academy"
  },
  {
    id: "cert-3",
    name: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard"
  },
  {
    id: "cert-4",
    name: "Frontend Development Internship Certificate",
    issuer: "Praxware Technologies"
  },
  {
    id: "cert-5",
    name: "Data Analytics Training & Certification",
    issuer: "Adani Skill Development Center"
  }
];

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Student of the Year Award",
    description: "Maintained a top-tier 9+ CGPA across all sem throughout the 3-year Bachelor of Computer Applications program, demonstrating consistent excellence, leadership, and high dedication.",
    icon: "🏆"
  }
];
