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
  name: 'Luka Aitken',
  role: 'Web Developer', // TODO: your title
  tagline: 'I build clean, fast, and accessible websites.', // TODO
  avatar: '/Luka_Profile.jpg',
  email: 'you@example.com', // TODO: your email
  resumeUrl: '/resume.pdf', // TODO: put your PDF in /public/resume.pdf
  bio: [
    "Hi, I'm Luka. I'm a developer who enjoys turning ideas into polished, working products.", // TODO
    'Outside of coding I like to keep learning, tinker with side projects, and share what I build.', // TODO
  ],
};

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  { label: 'Projects', link: '#projects', icon: Briefcase },
  { label: 'About', link: '#about', icon: User },
  { label: 'Resume', link: '#resume', icon: FileText },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  { icon: Github, label: 'GitHub', link: 'https://github.com/lukaaitken' },
  { icon: Linkedin, label: 'LinkedIn', link: '#' }, // TODO
  { icon: Mail, label: 'Email', link: `mailto:${profile.email}` },
];

const projectsData: ProjectType[] = [
  { imgSrc: '/images/project-ph-1.jpeg', title: 'Project One', tags: ['React', 'TypeScript'], projectLink: '#' },
  { imgSrc: '/images/project-ph-2.jpeg', title: 'Project Two', tags: ['Node.js', 'API'], projectLink: '#' },
  { imgSrc: '/images/project-ph-3.jpeg', title: 'Project Three', tags: ['Tailwind', 'Design'], projectLink: '#' },
  { imgSrc: '/images/project-ph-4.jpeg', title: 'Project Four', tags: ['Full stack'], projectLink: '#' },
]; // TODO: replace with your real projects

const education: ExperienceType[] = [
  { year: '20XX – 20XX', title: 'Your Degree or Program', institute: 'Your School', desc: 'A line about what you studied or focused on.' },
]; // TODO

const experience: ExperienceType[] = [
  { year: '20XX – Present', title: 'Your Role', institute: 'Company or Freelance', desc: 'A line or two about what you built and the impact it had.' },
]; // TODO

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
