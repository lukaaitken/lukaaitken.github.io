/**
 * Site content. Edit this file to update your portfolio.
 * Anything marked TODO is placeholder text.
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ToolsType,
} from '@/types';

import { Briefcase, FileText, Github, Home, Linkedin, Mail, User } from 'lucide-react';

export const profile = {
  name: 'Luka Aitken, EIT',
  role: 'Senior Systems Analyst',
  tagline: 'Engineer-in-Training (EIT) | Senior Systems Analyst | BEng Software Engineering Graduate',
  avatar: '/Luka_Profile.jpg',
  email: 'lukaaitken21@gmail.com',
  resumeUrl: '/resume.pdf', // TODO: put your PDF in /public/resume.pdf
  bio: [
    "Software Engineering graduate (B.Eng.), Engineer-in-Training (E.I.T.) and Senior Systems Analyst at Northern Health",
    'Outside of coding I like to keep learning, tinker with side projects, and share what I build.', 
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
  { year: 'SEPT 2020 – JUNE 2025', title: 'Bachelor of Engineering in Software Engineering', institute: 'Thompson Rivers University', desc: '{TO DO}' },
    { year: 'SEPT 2015 – JUNE 2020', title: 'High School Diploma', institute: 'Duchess Park Secondary School', desc: '{TO DO}' },
];

const experience: ExperienceType[] = [
  { year: 'JAN 2026 – Present', title: 'Senior Systems Analyst', institute: 'Northern Health', desc: "Develop and maintain SQL data marts, complex queries, and ETL processes supporting Northern Health's enterprise reporting environment. Contribute to the CeDaR platform, integrating patient and client records across clinical systems using FHIR standards. Build enterprise reports, dashboards, and scorecards using Tableau and SSRS to support data-driven decision-making across Northern Health." },
  { year: 'SEPT 2024 – JUNE 2025', title: 'Application Technical Analyst - Casual', institute: 'Northern Health', desc: "Working as a casual during my last year of school"},
  { year: 'AUG 2023 – AUG 2024', title: 'Application Technical Analyst - Co-op', institute: 'Northern Health', desc: ""},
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
