//Fill out here - Luka

import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ToolsType,
} from '@/types';

import { Briefcase, FileText, Github, Home, Linkedin, Mail, User } from 'lucide-react';

export const profile = {
  name: 'Luka Aitken',
  role: 'Senior Systems Analyst',
  tagline: 'Engineer-in-Training (EIT) | B.Eng. Software Engineering Graduate',
  avatar: '/Luka_Profile.jpg',
  email: 'aitkenatorcorp@gmail.com',
  resumeUrl: '/resume.pdf', // TODO: put your PDF in /public/resume.pdf
  bio: [
    "I'm a Software Engineering graduate from Thompson Rivers University and an Engineer-in-Training (EIT) with Engineers and Geoscientists BC.",
    "I currently work as a Senior Systems Analyst at Northern Health, where I support enterprise reporting, data integration, and business intelligence initiatives.",
    "My work involves developing SQL queries, maintaining data marts, supporting ETL processes, and building reporting solutions that help turn complex data into meaningful information.",
    "Outside of work, I enjoy developing personal projects, exploring new technologies, and continuing to expand my technical skills.", 
  ],
};

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  { label: 'About', link: '#about', icon: User },
  { label: 'Projects', link: '#projects', icon: Briefcase },
  { label: 'Resume', link: '#resume', icon: FileText },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  { icon: Github, label: 'GitHub', link: 'https://github.com/lukaaitken' },
  { icon: Linkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/in/lukaaitken/' },
  { icon: Mail, label: 'Email', link: `mailto:${profile.email}` },
];

const projectsData: ProjectType[] = [
  { imgSrc: '/images/project-ph-1.jpeg', title: 'Project One', tags: ['React', 'TypeScript'], projectLink: '#' },
  { imgSrc: '/images/project-ph-2.jpeg', title: 'Project Two', tags: ['Node.js', 'API'], projectLink: '#' },
  { imgSrc: '/images/project-ph-3.jpeg', title: 'Project Three', tags: ['Tailwind', 'Design'], projectLink: '#' },
  { imgSrc: '/images/project-ph-4.jpeg', title: 'Project Four', tags: ['Full stack'], projectLink: '#' },
]; 

const education: ExperienceType[] = [
  {
    year: 'SEPT 2020 – JUNE 2025',
    title: 'Bachelor of Engineering in Software Engineering',
    institute: 'Thompson Rivers University',
    desc: 'Completed a five-year engineering program focused on software development, programming, database systems, computer networks, software design, and engineering principles. Developed practical experience through individual and team-based projects, including full-stack application development, software design, and technical problem-solving.',
  },

  { 
    year: 'SEPT 2015 – JUNE 2020', 
    title: 'High School Diploma', 
    institute: 'Duchess Park Secondary School', 
    desc: '{TO DO}' },
];

const experience: ExperienceType[] = [
  { 
    year: 'JAN 2026 – Present', 
    title: 'Senior Systems Analyst', 
    institute: 'Northern Health', 
    desc: "Develop and maintain SQL data marts, complex queries, and ETL processes supporting Northern Health's enterprise reporting environment. Contribute to the CeDaR platform, integrating patient and client records across clinical systems using FHIR standards. Build enterprise reports, dashboards, and scorecards using Tableau and SSRS to support data-driven decision-making across Northern Health." },
  
  { 
    year: 'SEPT 2024 – JUNE 2025', 
    title: 'Application Technical Analyst - Casual', 
    institute: 'Northern Health', 
    desc: "Provided application support and assisted with technical initiatives within Northern Health's Corporate Application Services team while completing my final year of Software Engineering studies at Thompson Rivers University. Supported application-related workflows, documentation, and Microsoft 365 solutions. Continued contributing to team initiatives following the completion of my co-op placement."},
  
  { 
    year: 'AUG 2023 – AUG 2024', 
    title: 'Application Technical Analyst - Co-op', 
    institute: 'Northern Health', 
    desc: "Completed two co-op placements with Northern Health's Corporate Application Services team, contributing to application support and internal technology initiatives. Helped improve GoHealth BC workflows by migrating nursing deployment information and documentation from OneNote to SharePoint. Developed Microsoft Forms and Power Automate workflows to streamline information collection, improve communication, and automate deployment notifications. Created documentation and user guides to help staff navigate internal systems and technology."},
];

const tools: ToolsType[] = [
  { label: 'Figma', imgSrc: '/images/tools/figma.svg' },
  { label: 'CSS', imgSrc: '/images/tools/css3.svg' },
  { label: 'Tailwind CSS', imgSrc: '/images/tools/tailwindcss.svg' },
  { label: 'React', imgSrc: '/images/tools/react.svg' },
  { label: 'JavaScript', imgSrc: '/images/tools/javascript.svg' },
  { label: 'Node.js', imgSrc: '/images/tools/nodejs.svg' },
  { label: 'Express.js', imgSrc: '/images/tools/expressjs.svg' },
  { label: 'MongoDB', imgSrc: '/images/tools/mongodb.svg' },
];

export { socialLinks, projectsData, education, experience, tools, navLinks };
