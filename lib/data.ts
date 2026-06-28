import type {
  Experience,
  Project,
  Education,
  Certification,
  Skill,
  Testimonial,
  Achievement,
} from "@/types";

export const personalInfo = {
  name: "Manoj P",
  title: "Full-Stack Developer",
  tagline: "Building scalable web experiences with clean code & creative thinking.",
  email: "mail08.mano@gmail.com", // [EDIT] your email
  phone: "+91 6379455598", // [EDIT] your phone
  location: "Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/manoj-p-b75860261/",
  github: "https://github.com/manopalani", // [EDIT] your GitHub
  website: "https://manoj-eosin.vercel.app/", // [EDIT] your website
  resumeUrl: "/resume-manoj.pdf", // [EDIT] place resume in /public/
  about: `I'm a passionate Full-Stack Developer with a strong focus on building
    modern, performant, and user-centric web applications. I thrive at the
    intersection of design and engineering — crafting beautiful interfaces
    backed by rock-solid backend systems.`,
  objective: `Seeking challenging opportunities to leverage my technical expertise
    in full-stack development, contribute to innovative products, and grow
    alongside a talented team that values clean code, continuous learning,
    and real-world impact.`,
  avatar: "/mano.jpg", // [EDIT] add your photo to /public/
  stats: {
    experience: "3+",
    projects: "16+",
    technologies: "20+",
    certifications: "4+",
  },
};

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", level: 88, category: "Frontend" },
  { name: "Next.js", level: 82, category: "Frontend" },
  { name: "TypeScript", level: 80, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  { name: "HTML / CSS", level: 95, category: "Frontend" },

  // Backend
  { name: "Node.js", level: 78, category: "Backend" },
  { name: "Express.js", level: 75, category: "Backend" },
  { name: "REST APIs", level: 85, category: "Backend" },
  { name: "Java", level: 72, category: "Backend" },

  // Database
  { name: "MongoDB", level: 78, category: "Database" },
  { name: "MySQL", level: 75, category: "Database" },
  { name: "PostgreSQL", level: 68, category: "Database" },
  { name: "Firebase", level: 72, category: "Database" },

  // Cloud & DevOps
  { name: "Git / GitHub", level: 88, category: "DevOps" },
  { name: "Docker", level: 60, category: "DevOps" },
  { name: "AWS (Basics)", level: 55, category: "Cloud" },
  { name: "Vercel / Netlify", level: 85, category: "Cloud" },

  // Tools
  { name: "VS Code", level: 95, category: "Tools" },
  { name: "Postman", level: 85, category: "Tools" },
  { name: "Figma", level: 65, category: "Tools" },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "Cholan Tours pvt.ltd", // [EDIT]
    role: "Full-Stack Developer",
    duration: "Jun 2025 – Present",
    startDate: "2025-06",
    endDate: "Present",
    location: "Tamil Nadu, India",
    description: [
      "Developed and maintained full-stack web applications using React, next.js, laravel, and MySql.",
      "Collaborated with cross-functional teams to deliver features on time and with high quality.",
      "Improved application performance by 30% through code optimization and lazy loading strategies.",
      "Implemented RESTful APIs consumed by web and mobile clients.",
    ],
    technologies: ["React", "Next.js", "laravel", "MySql", "TypeScript", "Tailwind CSS"],
    achievements: [
      "Reduced page load time by 35% by implementing code splitting.",
      "Led migration of legacy codebase to TypeScript.",
    ],
  },
  {
    id: "exp-2",
    company: "Previous Company / Internship", // [EDIT]
    role: "Frontend Developer Intern",
    duration: "Jun 2023 – Dec 2023",
    startDate: "2023-06",
    endDate: "2023-12",
    location: "Remote",
    description: [
      "Built responsive UI components using React and Tailwind CSS.",
      "Worked closely with designers to translate Figma mockups into pixel-perfect interfaces.",
      "Integrated third-party APIs including payment gateways and mapping services.",
      "Wrote unit tests using Jest, increasing code coverage to 80%.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Jest"],
    achievements: [
      "Delivered 3 major features ahead of schedule.",
      "Received 'Best Intern' recognition for outstanding contributions.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory and payment integration.",
    longDescription:
      "A complete e-commerce platform built with Next.js and MongoDB, featuring user authentication, product management, cart, Stripe payments, and an admin dashboard.",
    image: "/projects/ecommerce.png",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind CSS"],
    githubUrl: "https://github.com/manojp/ecommerce", // [EDIT]
    liveUrl: "https://ecommerce-demo.vercel.app", // [EDIT]
    features: [
      "JWT-based authentication",
      "Stripe payment integration",
      "Admin dashboard",
      "Real-time inventory tracking",
    ],
    category: "Full Stack",
  },
  {
    id: "proj-2",
    title: "Task Management App",
    description: "Collaborative task board with drag-and-drop, real-time updates, and team management.",
    longDescription:
      "A Trello-like task management application with WebSocket-powered real-time collaboration, drag-and-drop using dnd-kit, and role-based access control.",
    image: "/projects/taskapp.png",
    technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Chakra UI"],
    githubUrl: "https://github.com/manojp/taskboard", // [EDIT]
    liveUrl: "https://taskboard-demo.vercel.app", // [EDIT]
    features: [
      "Drag-and-drop Kanban board",
      "Real-time collaboration via WebSockets",
      "Team roles & permissions",
      "Activity history",
    ],
    category: "Full Stack",
  },
  {
    id: "proj-3",
    title: "Developer Portfolio",
    description: "This very portfolio — built with Next.js, TypeScript, and Framer Motion.",
    longDescription:
      "A modern personal portfolio with dark/light mode, animated sections, responsive design, and SEO optimisation, built with Next.js 15 and Framer Motion.",
    image: "/projects/portfolio.png",
    technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/manojp/portfolio", // [EDIT]
    liveUrl: "https://manojp.dev", // [EDIT]
    features: [
      "Animated sections with Framer Motion",
      "Dark / Light theme toggle",
      "SEO optimised with JSON-LD",
      "Fully responsive",
    ],
    category: "Frontend",
  },
  {
    id: "proj-4",
    title: "Weather Dashboard",
    description: "Real-time weather application with 7-day forecast, geolocation, and beautiful UI.",
    longDescription:
      "A weather dashboard powered by OpenWeatherMap API with geolocation-based detection, 7-day forecast, hourly breakdown, and animated weather icons.",
    image: "/projects/weather.png",
    technologies: ["React", "TypeScript", "OpenWeatherMap API", "Chart.js"],
    githubUrl: "https://github.com/manojp/weather", // [EDIT]
    liveUrl: "https://weather-demo.vercel.app", // [EDIT]
    features: [
      "Geolocation-based weather detection",
      "7-day & hourly forecasts",
      "Interactive charts",
      "Animated weather icons",
    ],
    category: "Frontend",
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    institution: "Your University / College Name", // [EDIT]
    degree: "Bachelor of Engineering / Technology", // [EDIT]
    field: "Computer Science & Engineering", // [EDIT]
    duration: "2020 – 2024", // [EDIT]
    startYear: "2020",
    endYear: "2024",
    grade: "CGPA: 8.5 / 10", // [EDIT]
    activities: ["Coding Club", "Hackathons", "Tech Events"],
  },
  {
    id: "edu-2",
    institution: "Your School / Higher Secondary", // [EDIT]
    degree: "Higher Secondary Certificate (HSC)",
    field: "Science – Mathematics, Physics, Computer Science",
    duration: "2018 – 2020",
    startYear: "2018",
    endYear: "2020",
    grade: "Percentage: 88%", // [EDIT]
  },
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    date: "2024",
    credentialId: "XXXX-XXXX", // [EDIT]
    url: "https://coursera.org/verify/XXXX", // [EDIT]
  },
  {
    id: "cert-2",
    name: "IBM Full Stack Software Developer",
    issuer: "IBM / Coursera",
    date: "2023",
    credentialId: "XXXX-XXXX", // [EDIT]
    url: "https://coursera.org/verify/XXXX", // [EDIT]
  },
  {
    id: "cert-3",
    name: "Meta Front-End Developer",
    issuer: "Meta / Coursera",
    date: "2023",
    credentialId: "XXXX-XXXX", // [EDIT]
    url: "https://coursera.org/verify/XXXX", // [EDIT]
  },
  {
    id: "cert-4",
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "XXXX-XXXX", // [EDIT]
    url: "https://aws.amazon.com/verify/XXXX", // [EDIT]
  },
];

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Hackathon Finalist",
    description: "Reached the finals of [Hackathon Name] — built a full-stack solution in 24 hours.", // [EDIT]
    date: "2024",
    icon: "🏆",
  },
  {
    id: "ach-2",
    title: "Open Source Contributor",
    description: "Contributed bug fixes and features to open-source projects with 500+ stars on GitHub.",
    date: "2023",
    icon: "🌐",
  },
  {
    id: "ach-3",
    title: "Best Intern Award",
    description: "Recognised as Best Intern for delivering 3 major features ahead of schedule.",
    date: "2023",
    icon: "⭐",
  },
  {
    id: "ach-4",
    title: "150+ LeetCode Problems",
    description: "Solved 150+ algorithmic problems on LeetCode, achieving a rating in the top 30%.",
    date: "Ongoing",
    icon: "💡",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Your Manager / Mentor Name", // [EDIT]
    role: "Senior Software Engineer",
    company: "Company Name",
    content:
      "Manoj is one of the most dedicated developers I've worked with. His ability to pick up new technologies quickly and deliver high-quality work consistently is impressive. A true team player.",
    linkedin: "https://linkedin.com/in/XXXX", // [EDIT]
  },
  {
    id: "test-2",
    name: "Colleague / Peer Name", // [EDIT]
    role: "Product Manager",
    company: "Company Name",
    content:
      "Working with Manoj was a pleasure. He always brought creative solutions to complex problems and had an eye for detail that made every feature shine. Highly recommend him.",
    linkedin: "https://linkedin.com/in/XXXX", // [EDIT]
  },
  {
    id: "test-3",
    name: "Professor / Mentor", // [EDIT]
    role: "Assistant Professor, CSE",
    company: "University Name",
    content:
      "Manoj showed exceptional aptitude in programming and problem-solving during his studies. His passion for web development was evident in every project he undertook.",
    linkedin: "https://linkedin.com/in/XXXX", // [EDIT]
  },
];

export const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "Framer Motion", "Docker",
  "AWS", "Git", "GraphQL", "Firebase", "Redis", "Linux",
  "Figma", "Jest", "Prisma", "Vercel",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
