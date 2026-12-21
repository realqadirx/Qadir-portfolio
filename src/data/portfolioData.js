import {
  Award,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Laptop,
  Mail,
  Server,
  Wrench,
} from "lucide-react";
import aboutImage from "../assets/priya-about.png";
import wanderlustImage from "../assets/projects/wanderlust.png";
import schoolImage from "../assets/projects/school-management.png";
import weatherImage from "../assets/projects/weather-app.png";

// Centralized portfolio content keeps section components focused on rendering only.
export const aboutMilestones = [
  [Briefcase, "Frontend Developer at Anslation", "Building production interfaces with React & Next.js."],
  [GraduationCap, "BCA Graduate", "Bachelor of Computer Applications, JB Knowledge Park."],
  [Award, "Certificate of Recognition", "Recognized for outstanding contribution during internship."],
];

export const stats = [
  ["9+", "Months Experience"],
  ["3+", "Major Projects"],
  ["Frontend", "Developer"],
  ["MERN", "Stack"],
];

// Experience bullet points shown in the internship timeline card.
export const fullTimeExperienceTools = [
  "Worked on company internal assets",
  "Built responsive production UI",
  "Handled UI fixes and layout refinements",
  "Optimized user experience across screens",
  "Collaborated on real product features",
];

export const internshipExperienceTools = [
  "ALT F Tool development",
  "Landing Page",
  "Blog Page",
  "Hiring Portal",
  "Responsive UI Development",
  "Git & GitHub workflow",

];

// Highlight chips rendered above the detailed skill cards.
export const featuredSkills = [
  "React",
  "Next.js",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "Git",
  "Material UI",
  "Express.js",
];

// Skill values map to Tailwind width classes in components/ui/styles.js.
export const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [["React", 92], ["Next.js", 88], ["JavaScript", 90], ["HTML5", 95], ["CSS3", 92], ["Material UI", 85]],
  },
  { title: "Backend", icon: Server, skills: [["Node.js", 80], ["Express.js", 78]] },
  { title: "Database", icon: Database, skills: [["MongoDB", 82], ["MySQL", 78]] },
  { title: "Tools", icon: Wrench, skills: [["Git", 88], ["GitHub", 90], ["Vercel", 85], ["Netlify", 82]] },
  {
    title: "Concepts",
    icon: Laptop,
    skills: [["Responsive Design", 92], ["REST APIs", 85], ["Component Architecture", 88]],
  },
];

// Project card content and images for the featured projects grid.
export const projects = [
  {
    title: "Wanderlust Travel Listing Platform",
    image: wanderlustImage,
    liveUrl: "https://wanderlust-project-r524.onrender.com",
  githubUrl: "https://github.com/Priya-2005-Sharma/Wanderlust",
    description: "A full-stack travel listing platform where users browse, list, and review stays.",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap"],
  },
  {
    title: "Next.js School Management System",
    image: schoolImage,
    liveUrl: "https://nextjs-schools.onrender.com",
  githubUrl: "https://github.com/Priya-2005-Sharma/nextjs-schools",
    description: "A role-based dashboard to manage students, classes, attendance and schedules.",
    tags: ["Next.js", "React", "MySQL", "Tailwind CSS"],
  },
  {
    title: "Weather App",
    image: weatherImage,
     githubUrl: "https://github.com/Priya-2005-Sharma/weather",
    description: "A responsive weather app with live forecasts and a clean, glanceable UI.",
    tags: ["React", "JavaScript", "REST API", "CSS3"],
  },
];

export const education = [
  ["BCA — Bachelor of Computer Applications", "JB Knowledge Park", "Computer science fundamentals, programming, and web technologies."],
  ["Class XII", "Senior Secondary", "Scored 95.4% — strong foundation in core subjects."],
  ["Delta Full Stack Web Development", "Apna College", "Hands-on full stack training covering MERN and modern tooling."],
];

export const achievements = [
  ["Certificate of Recognition", "Awarded for outstanding contribution during my internship."],
  ["Internship Completion", "Successfully completed a 6-month frontend internship at Anslation."],
  ["Full Stack Projects", "Designed and shipped 3+ full stack applications end to end."],
  ["Academic Excellence", "Scored 95.4% in Class XII with consistent top performance."],
];

export const contactLinks = [
  [Mail, "Email", "priyasharma00978@gmail.com"],
  [ExternalLink, "GitHub", "https://github.com/Priya-2005-Sharma"],
  [ExternalLink, "LinkedIn", "https://linkedin.com/in/priyasharma01"],
];

export { aboutImage };
