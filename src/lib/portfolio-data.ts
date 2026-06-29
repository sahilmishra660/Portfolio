import ecommerceImg from "../assets/project-ecommerce.jpg";
import designSystemImg from "../assets/project-design-system.jpg";
import dashboardImg from "../assets/project-dashboard.jpg";
import aboutImg from "../assets/about.jpg";

export const personal = {
  name: "Sahil Mishra",
  shortName: "SM",
  role: "Software Engineer & Front-End Developer",
  tagline:
    "I build fast, accessible, and polished web experiences that turn complex logic into smooth interactions.",
  email: "sahilmishra3341@gmail.com",
  location: "Kanpur, India",
  bio: [
    "I am a Software Engineer and Front-End Developer pursuing my BCA at PSIT Institute of Technology, Kanpur. My focus is on turning complex architectural logic into smooth, high-performance web experiences.",
    "By combining computer science fundamentals—like Data Structures, OOPs, and DBMS—with modern web frameworks, I build scalable applications that bridge the gap between clean code and great user design.",
  ],
  image: aboutImg,
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export const projects = [
  {
    id: "algoplayground",
    title: "AlgoPlayground — Interactive Algorithm Visualization Platform",
    description:
      "A cross-platform (Web + Mobile) educational platform that visually demonstrates sorting, pathfinding, trees, and graphs with step-by-step animations. Integrates an AI layer to explain algorithm steps, debug user code, and personalize learning. Features speed control, pause/resume, and interactive node creation.",
    image: ecommerceImg,
    tags: ["Next.js", "Tailwind CSS", "React Native (Expo)", "Node.js", "MongoDB", "Canvas/SVG", "LLM / AI"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "ai-resume-screening",
    title: "AI-Based Resume Screening System",
    description:
      "An intelligent resume screening tool that parses candidate resumes, scores them against job descriptions, and surfaces the best matches using NLP and AI. Helps recruiters cut shortlisting time and reduce bias.",
    image: designSystemImg,
    tags: ["AI / NLP", "Python", "Node.js", "MongoDB", "REST API", "React"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio Website",
    description:
      "This very portfolio — a fast, accessible, fully responsive site built with React, TanStack Router, and Tailwind CSS. Features a dark Midnight Indigo theme, smooth scroll animations, and SEO-optimized routes.",
    image: dashboardImg,
    tags: ["React", "TypeScript", "TanStack Router", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    sourceUrl: "#",
  },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "TanStack Router",
      "Framer Motion",
      "Responsive Design",
      "Accessibility",
    ],
  },
  {
    category: "Software & CS Fundamentals",
    items: [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Problem Solving",
      "Git & GitHub",
    ],
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JSON"],
  },
];

export const experience = [
  {
    id: "algoplayground-project",
    role: "Creator — AlgoPlayground",
    company: "Major Academic Project",
    period: "2025 — Present",
    description:
      "Designed and built an interactive algorithm visualization platform for web and mobile, combining full-stack engineering with an AI explanation layer.",
    highlights: [
      "Built sorting, pathfinding, tree, and graph visualizers with step-by-step playback and speed control",
      "Integrated an LLM-based AI explainer to walk users through each algorithm step and debug their code",
      "Architected a cross-platform stack: Next.js + Tailwind on web, React Native (Expo) on mobile, Node.js + MongoDB on the backend",
    ],
  },
  {
    id: "ai-resume-project",
    role: "Developer — AI-Based Resume Screening System",
    company: "Personal Project",
    period: "2024",
    description:
      "Built an AI-powered resume screening tool that automatically ranks candidate resumes against a given job description.",
    highlights: [
      "Implemented resume parsing and keyword/skill extraction using NLP",
      "Designed scoring logic to match candidates to job requirements",
      "Exposed results through a clean REST API consumed by a React front-end",
    ],
  },
  {
    id: "portfolio-project",
    role: "Designer & Developer — Personal Portfolio",
    company: "Self-Initiated",
    period: "2025",
    description:
      "Designed and shipped this portfolio site to showcase my work as a software and front-end developer.",
    highlights: [
      "Built with React, TypeScript, TanStack Router, and Tailwind CSS",
      "Implemented a custom Midnight Indigo design system with semantic tokens",
      "Added scroll-triggered animations, SEO metadata per route, and full mobile responsiveness",
    ],
  },
];
