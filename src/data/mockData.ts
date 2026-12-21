export interface SocialLink {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  aboutBio: string;
  location: string;
  email: string;
  phone?: string;
  availability: string;
  cvUrl?: string;
  socials: SocialLink[];
  stats: { value: string; label: string }[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  status: "Active" | "Completed";
  summary: string;
  highlights: string[];
  techStack: string[];
}
export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  myContribution?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  theme: "linen" | "sage" | "forest";
}

export interface SkillItem {
  id: number;
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools";
}



export const profileData: ProfileData = {
  name: "Maimunah Tabassum",
  role: "Full-Stack Developer",
  tagline: "I design and build fast, scroll-driven web applications with clean architecture and thoughtful motion.",
  aboutBio:
    "I'm a computer science student and full-stack developer focused on building practical, user-friendly software for businesses and creators. From responsive interfaces to relational database backends, I like turning messy ideas into reliable products.",
  location: "Sylhet, Bangladesh",
  email: "maimunah.tabassum.08@gmail.com",
  availability: "Available for new projects",
  cvUrl: "https://drive.google.com/file/d/1DDAQLt-SEccKt7xVHPJ-fRqfyDH-JxMj/view?usp=sharing",
  // Replace these placeholder profile URLs with your real links.
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/maimunah-tabassum",
    },
    {
      label: "GitHub",
      href: "https://github.com/maimu-nah",
    },
  ],
  stats: [
    { value: "10+", label: "Projects Built" },
    { value: "03+", label: "Years Learning" },
    { value: "05", label: "Core Technologies" },
  ],
};

export const educationData: EducationItem[] = [
  {
    id: 1,
    institution: "Sylhet Engineering College",
    degree: "B.Sc. in Computer Science & Engineering",
    period: "2024 – Present",
    details: "Focusing on full-stack web engineering, database systems, algorithms, and software architecture.",
  },
 
];

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Define", description: "Clarify goals & features." },
  { number: "02", title: "Design", description: "Clean layouts & motion." },
  { number: "03", title: "Build", description: "Typed frontend & APIs." },
  { number: "04", title: "Review", description: "Test speed & edge cases." },
  { number: "05", title: "Launch", description: "Deploy, monitor, iterate." },
];

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "TechNest",
    category: "E-Commerce Gadget Store",
    description:
      "An e-commerce web app which lets users browse products, search or filter, and add items to a cart and check out. I built it to practice building a production-style storefront with the Next.js App Router",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    theme: "sage",
  },
  {
    id: 2,
    title: "SmartShop",
    category: "Ecommerce Website",
    description:
      "Smart Shop is a group e-commerce project built by a team of 6 developers. Shoppers can browse products, add items to a cart, apply promo codes, track orders, and sign in to an account. It also includes a voice assistant feature, plus offers and coupons, customer testimonials, a newsletter signup, and the usual store pages (About, Contact, FAQs, policies, payment methods)",
    techStack: ["Next.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    myContribution: "I worked on Chatbot and Frontend Part, and collaborated with teammates through GitHub.",
    liveUrl: "https://smartshop-indol.vercel.app/",
    githubUrl: "https://github.com/NazmulhaqueD/smart-shop",
    theme: "linen",
  },
  {
    id: 3,
    title: "BlockWise",
    category: 
    "Property Management Platform",
    description:
      "BlockWise is a full-stack web app for finding and renting apartments. Users can browse and filter listings, view them on an interactive map, and apply for rental agreements. Once an agreement is accepted, they become members and can pay rent online with Stripe. Admins get a dashboard to manage members, agreements, announcements and discount coupons. Access is controlled by three roles (User, Member, Admin).",
    techStack: ["React", "Tailwind CSS", "Firebase", "MongoDB", "Node.js", "Express.js", "Stripe", "React Router", "Framer Motion"],
    liveUrl: "https://blockwise-client.web.app/",
    githubUrl: "https://github.com/maimu-nah/blockwise-client",
    theme: "forest",
  },
  {
    id: 4,
    title: "mChat",
    category: "Real-Time Chat Application",
    description:
      "mChat is a real-time chat app with a WhatsApp-style interface that works well on mobile. Users can register and log in, join chat rooms, and send private direct messages. The app shows who is online, displays typing indicators, and lets users search rooms and DMs. Real-time messaging, authentication and the database run on Supabase, and the app is built with Next.js.",
    techStack: ["Next.js", "Supabase(database, auth, realtime)", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://mchat-eosin.vercel.app/",
    githubUrl: "https://github.com/maimu-nah/mchat",
    theme: "sage",
  },
];

export const skillsData: SkillItem[] = [
  { id: 1, name: "Next.js", category: "Frontend" },
  { id: 2, name: "React", category: "Frontend" },
  { id: 3, name: "TypeScript", category: "Frontend" },
  { id: 4, name: "Tailwind CSS", category: "Frontend" },
  { id: 5, name: "HTML", category: "Frontend" },
  { id: 6, name: "CSS", category: "Frontend" },
  { id: 7, name: "JavaScript", category: "Frontend" },
  { id: 8, name: "TanStack Query", category: "Frontend" },
  { id: 9, name: "Framer Motion", category: "Frontend" },
  { id: 10, name: "Zustand", category: "Frontend" },
  { id: 11, name: "Node.js", category: "Backend" },
  { id: 12, name: "REST APIs", category: "Backend" },
  { id: 13, name: "Prisma ORM", category: "Backend" },
  { id: 14, name: "Express.js", category: "Backend" },
  { id: 15, name: "PostgreSQL", category: "Database" },
  { id: 16, name: "MySQL", category: "Database" },
  { id: 17, name: "MongoDB", category: "Database" },
  { id: 18, name: "SQL Design", category: "Database" },
  { id: 19, name: "Git & GitHub", category: "Tools" },
  { id: 20, name: "Figma", category: "Tools" },
  { id: 21, name: "Vercel", category: "Tools" },
  { id: 22, name: "Stripe", category: "Tools" },
  { id: 23, name: "Firebase", category: "Tools" },
  
];


export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "SmithIT",
    period: "November(2026) – Present",
    status: "Active",
    summary:
      "Building and maintaining production web software for real clients across frontend interfaces, backend APIs, and database workflows.",
    highlights: [
      "Develop and maintain a client hotel website, working across frontend and backend to deliver features for a real client.",
      "Collaborate with the team on requirements, code reviews, and releases.",
    ],
    techStack: ["Next.js", "TypeScript", "MySQL", "Tailwind CSS", "REST APIs"],
  },
  {
    id: 2,
    role: "Full Stack Developer(Remote)",
    company: "TechArenaX",
    period: "September(2026) – November(2026)",
    status: "Completed",
    summary:
      "Sole developer responsible for architecting, building, and end-to-end testing full-stack web applications from scratch.",
    highlights: [
      "Built a full stack e-commerce platform from scratch, including product catalog, shopping cart, checkout, user authentication, and an admin dashboard.",
      "Developed a company website from scratch, covering both frontend and backend.",
      "Worked as the sole developer on both projects and independently tested all features end to end before delivery.",
    ],
    techStack: ["Full Stack", "Authentication", "Admin Dashboard", "E-Commerce", "E2E Testing"],
  },
];

