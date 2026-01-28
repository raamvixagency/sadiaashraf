
import { Project, SkillCategory, Experience, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Sadia Ashraf",
  role: "Senior WordPress Architect",
  email: "sadiaashraf014@gmail.com",
  location: "Okara, Pakistan",
  summary: "A result-driven Senior Website Developer with a specialization in high-performance WordPress ecosystems. With over 4 years of academic background and intensive industry experience at FicerTech, I bridge the gap between aesthetic frontend design and robust backend scalability. My mission is to engineer digital experiences that aren't just visually stunning, but are mathematically optimized for speed, SEO, and user conversion.",
  stats: [
    { label: "Projects Delivered", value: "50+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Page Speed Avg.", value: "95+" },
    { label: "Years Experience", value: "3+" }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Ecosystem Engineering",
    proficiency: 98,
    description: "Architecting robust, scalable backends and modular theme frameworks.",
    skills: ["WordPress Core", "Next.js Framework", "API Orchestration", "PHP/MySQL", "Custom Plugin Logic", "Scalable Architecture"]
  },
  {
    category: "Experience Design",
    proficiency: 95,
    description: "Crafting pixel-perfect, high-conversion interfaces with fluid motion.",
    skills: ["Elementor Pro Mastery", "Advanced Tailwind/CSS", "UI/UX Prototyping", "Responsive Systems", "Framer Motion", "Accessibility (A11y)"]
  },
  {
    category: "Performance Tuning",
    proficiency: 92,
    description: "Mathematical optimization for sub-second load times and search dominance.",
    skills: ["Core Web Vitals", "Lighthouse Audits", "Database Optimization", "CDN Strategy", "Advanced Caching", "Asset Minification"]
  },
  {
    category: "Search Strategy",
    proficiency: 90,
    description: "Dominating SERPs through technical SEO and content semantic mapping.",
    skills: ["Rank Math Expert", "Schema Implementation", "Keyword Topology", "Technical SEO Audits", "Local SEO Growth", "Google Search Console"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Lead Website Developer",
    company: "FicerTech",
    period: "2024 - PRESENT",
    location: "Onsite",
    details: [
      "Orchestrating high-traffic WordPress deployments for global enterprise clients.",
      "Developing custom theme frameworks and plugin configurations for bespoke requirements.",
      "Leading technical audits to improve site performance and search engine visibility.",
      "Mentoring junior developers on best practices in clean code and responsive architecture.",
      "Liaising directly with stakeholders to translate business goals into technical roadmaps."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Luxury Beauty Ecosystem",
    description: "A high-conversion booking platform built with advanced Elementor logic and custom CSS animations.",
    tags: ["WordPress", "Elementor Pro", "Booking Engine"],
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
  },
  {
    title: "Gourmet Digital Experience",
    description: "A restaurant hub featuring interactive menus, real-time reservations, and optimized local SEO.",
    tags: ["UI/UX", "Rank Math", "Responsive"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Executive Tech Portfolio",
    description: "A lightning-fast portfolio site leveraging Next.js for SSR and framer-motion for cinematic reveals.",
    tags: ["Next.js", "Tailwind", "Animation"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
  },
  {
    title: "Academic Portal System",
    description: "Complex information architecture designed for high-volume educational data and student outreach.",
    tags: ["Architecture", "Scalability", "SEO"],
    image: "https://images.unsplash.com/photo-1523050335102-c32509087440?q=80&w=2070&auto=format&fit=crop"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Advanced WordPress Engineering", issuer: "Udemy Professional" },
  { name: "Full-Stack Web Architect", issuer: "Coursera / Meta" },
  { name: "Google SEO Expert Certification", issuer: "Google Digital Garage" }
];

export const EDUCATION = [
  {
    degree: "BS Computer Information Technology",
    school: "University of Okara",
    period: "2020 - 2024"
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Govt College Okara",
    period: "2018 - 2020"
  }
];
