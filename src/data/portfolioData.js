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
import aureliaImage from "../assets/projects/aurelia.png";
import ranthamImage from "../assets/projects/rantham.png";
import weatherImage from "../assets/projects/weather-app.png";

// Centralized portfolio content keeps section components focused on rendering only.
export const aboutMilestones = [
  [Briefcase, "Web Developer at Heptley", "Building production interfaces with React & Next.js."],
  [GraduationCap, "BCA Graduate", "Bachelor of Computer Applications, Maharshi Dayanand University - Rohtak."],
  [Award, "Certificate of Recognition", "Recognized for outstanding contribution during internship."],
];

export const stats = [
  ["4+", "Months Experience"],
  ["3+", "Major Projects"],
  ["Frontend", "Developer"],
  ["MERN", "Stack"],
];

// Experience bullet points shown in the internship timeline card.
export const fullTimeExperienceTools = [
  "Deployment Management",
  "Authentication",
  "Software Development",
  "Cross-browser Testing",
  "Server-side Development",
  "Database Design",
];

export const internshipExperienceTools = [
  "REST APIs",
  "Database Management",
  "Component Development",
  "Debugging & Testing",
  "Responsive UI Development",
  "Performance Optimization",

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
    title: "AURELIA – Full Stack Beauty E-commerce Platform",
    image: aureliaImage,
    liveUrl: "https://ecomweb-1-cil2.onrender.com/",
  githubUrl: "https://github.com/realqadirx/AURELIA-SkinCare-MakeUp-ProductStore",
    description: "AURELIA is a full-stack MERN e-commerce platform for skincare and makeup products, featuring a seamless shopping experience, product management, and secure online transactions.",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap"],
  },
  {
    title: "RANTHAM – Crafting a Digital Presence for Premium Spices",
    image: ranthamImage,
    liveUrl: "https://rantham-masala.vercel.app/",
  githubUrl: "https://github.com/realqadirx/Rantham-masala",
    description: "RANTHAM is a modern, responsive spice manufacturing website built with Next.js, showcasing premium spice products, company information, and seamless customer enquiries through email and WhatsApp.",
    tags: ["Next.js", "React", "MySQL", "Tailwind CSS"],
  },
  {
    title: "Weather App",
    image: weatherImage,
     githubUrl: "https://github.com/realqadirx/weather",
    description: "A responsive weather app with live forecasts and a clean, glanceable UI.",
    tags: ["React", "JavaScript", "REST API", "CSS3"],
  },
];

export const education = [
  ["BCA — Bachelor of Computer Applications", "Maharshi Dayanand University", "BCA graduate from Maharshi Dayanand University, with a strong foundation in computer applications, programming, database management, and software development."],
  ["Class XII", "Government Boys Senior Secondary School, Dharampura", "Completed my schooling at Government Boys Senior Secondary School, Dharampura, Najafgarh, Delhi, building a strong academic foundation and developing an early interest in technology."],
  ["DSA with Java (Alpha)", "Apna College", "Data structures and algorithms training in Java."],
];

export const achievements = [
  ["Certificate of Recognition", "Awarded for outstanding contribution during my internship."],
  ["Internship Completion", "Successfully completed a 6-month frontend internship at Anslation."],
  ["Full Stack Projects", "Designed and shipped 3+ full stack applications end to end."],
  ["Academic Excellence", "Scored 95.4% in Class XII with consistent top performance."],
];

export const contactLinks = [
  [Mail, "Email", "realqadirx@gmail.com"],
  [ExternalLink, "GitHub", "https://github.com/realqadirx"],
  [ExternalLink, "LinkedIn", "https://www.linkedin.com/in/qadir-raza-b591092a8/"],
];

