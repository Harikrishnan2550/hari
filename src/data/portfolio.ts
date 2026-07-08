export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  inProgress?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  points: string[];
  skills?: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: number; icon?: string }[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  aboutText: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter?: string;
  skills: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
}

export const portfolioData: PortfolioData = {
  name: "Harikrishnan T",
  title: "Full Stack Developer",
  subtitle: "MERN Stack | Next.js | TypeScript",
  bio: "Full Stack Developer with 9 months of full-time professional experience and 8 months of internship experience building, deploying, and maintaining scalable web applications.",
  aboutText: "I am a detail-oriented Full Stack Developer specializing in the MERN stack, Next.js, and TypeScript. I have 9 months of full-time experience alongside an 8-month internship, during which I built and launched production-ready SaaS platforms, matrimony sites, export portals, and e-commerce applications. I have experience designing REST APIs, user authentication (JWT & OTP), role-based dashboards, and deploying live production applications on Hostinger and DigitalOcean VPS environments.",
  email: "harik2021a@gmail.com",
  phone: "+91 8714302550",
  github: "https://github.com/Harikrishnan2550",
  linkedin: "https://linkedin.com/in/hari-krishnan-t-473697306",
  skills: [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "HTML5 / CSS3" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
        { name: "Zustand (State Management)" }
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "REST APIs" },
        { name: "MongoDB" },
        { name: "Mongoose / MongoDB Atlas" },
        { name: "JWT Authentication" },
        { name: "OTP Authentication" }
      ]
    },
    {
      title: "Deployment & Tools",
      skills: [
        { name: "Hostinger VPS" },
        { name: "DigitalOcean VPS" },
        { name: "Vercel / Netlify / Render" },
        { name: "Git & GitHub" },
        { name: "Postman" },
        { name: "Cloudinary" },
        { name: "Brevo (Email/SMS)" }
      ]
    },
    {
      title: "Practices & Architecture",
      skills: [
        { name: "MVC Architecture" },
        { name: "SEO Optimization" },
        { name: "Responsive Web Design" },
        { name: "Performance Optimization" }
      ]
    }
  ],
  projects: [
    {
      id: "bsoft",
      title: "BSOFT – Student Management SaaS",
      description: "Developed an Institute Partner & Student Management SaaS with Admin, Partner, and Student modules. Features referral tracking, wallet management, withdrawal workflows, OTP authentication, and role-based dashboards.",
      image: "/bsoft.jpeg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "OTP Auth", "Tailwind CSS"],
      liveUrl: "https://bsofteducation.in/",
      featured: true
    },
    {
      id: "akhilendia",
      title: "Akhilendia Nadar Matrimony Platform",
      description: "Built a matrimony application incorporating profile management, dynamic gallery uploads, administrative control systems, and customized backend APIs.",
      image: "/matrimony.png",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS Modules"],
      liveUrl: "https://login.akhilendianadar.in/",
      featured: true
    },
    {
      id: "hytec",
      title: "Hytec Exports",
      description: "Developed a responsive B2B export business website leveraging Next.js and TypeScript. Features full SEO optimization, Brevo contact integration, and production hosting deployment.",
      image: "/hytec.png",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Brevo Integration", "SEO"],
      liveUrl: "https://hytecexports.com/",
      featured: true
    },
    {
      id: "gusto",
      title: "Gusto Frozen Foods",
      description: "Designed and developed a highly interactive, animated showcase website for a premium fruit pulp manufacturing company. Built with Next.js and JavaScript, featuring premium layouts, custom animations, and responsive components.",
      image: "/joozmi.png",
      tags: ["Next.js", "JavaScript", "Tailwind CSS", "Animations", "Responsive Design"],
      liveUrl: "https://gustofrozenfoods.com/",
      featured: true
    },
    {
      id: "telaura",
      title: "Telaura Mobile Shop (Dubai)",
      description: "Created a responsive retail business website for mobile sales. Developed custom inquiry workflows, reusable UI components, and optimized user flows for international clients.",
      image: "/telaura.png",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "Node.js"],
      liveUrl: "https://telauratech.com/",
      featured: false
    },
    {
      id: "fill-chill",
      title: "Fill & Chill Food Court",
      description: "Designed a dynamic gallery management website for a food court. Features admin controls for file uploads, database APIs, and a responsive frontend.",
      image: "/fillandchill.png",
      tags: ["MERN Stack", "Cloudinary", "Express.js", "Tailwind CSS"],
      liveUrl: "https://fillandchill.in/",
      featured: false
    },
    {
      id: "ixora-solar",
      title: "Ixora Solar (Protech Automation)",
      description: "Engineered a scalable document management portal with PDF upload systems, secure administrator dashboards, and responsive layout interfaces.",
      image: "/ixora.png",
      tags: ["Next.js", "Express.js", "MongoDB", "Node.js", "Tailwind CSS"],
      liveUrl: "https://protechautomationsolar.com/",
      featured: false
    },
    {
      id: "brighttech",
      title: "BrightTech Solar (In Progress)",
      description: "Developing a responsive, optimized company website for a solar energy provider. Built using Next.js and TypeScript, incorporating premium typography, layout structures, and SEO best practices.",
      image: "/brighttech.png",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
      liveUrl: "https://brighttech-beta.vercel.app/",
      featured: true,
      inProgress: true
    },
    {
      id: "yarchitect",
      title: "YArchitect Studio (In Progress)",
      description: "Building a dynamic, interactive web presence for an architectural design firm. Utilizes Next.js and TypeScript for the frontend, coupled with Express.js for scalable API integration.",
      image: "/yarchitect.png",
      tags: ["Next.js", "TypeScript", "Express.js", "Tailwind CSS"],
      liveUrl: "https://yarchitect-seven.vercel.app/",
      featured: true,
      inProgress: true
    },
    {
      id: "prconstruction",
      title: "Construction Company Portal (In Progress)",
      description: "Creating a clean, modern showcase platform for a construction and infrastructure engineering firm. Leverages Next.js and JavaScript for smooth animations and a responsive mobile layout.",
      image: "/prconstruction.png",
      tags: ["Next.js", "JavaScript", "Tailwind CSS", "Framer Motion"],
      liveUrl: "https://construction-xi-nine.vercel.app/",
      featured: true,
      inProgress: true
    }
  ],
  experiences: [
    {
      id: "winshine",
      company: "Winshine Infotech",
      role: "MERN Stack Developer",
      period: "Oct 2025 – Present (9 months)",
      description: "Responsible for full-stack feature development and production hosting maintenance.",
      points: [
        "Developed and maintained production-grade SaaS, business, and client-facing web applications.",
        "Built scalable REST APIs, custom authentication systems, role-based dashboards, and content management solutions.",
        "Worked extensively with React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
        "Managed Hostinger VPS deployments, SSL certificate configurations, custom domain setup, and high-availability hosting."
      ]
    },
    {
      id: "tegrand",
      company: "Tegrand Infotech",
      role: "Full Stack Development Intern",
      period: "Feb 2025 – Sep 2025 (8 months)",
      description: "Supported engineering teams in developing customer-facing MERN stack modules.",
      points: [
        "Contributed to live client-facing projects utilizing React.js, Express.js, and Node.js.",
        "Created responsive front-end modules, RESTful backend APIs, user authentication, and MongoDB structures.",
        "Built reusable UI components and responsive design grids to maintain site-wide design consistency.",
        "Participated in build deployment and production integration workflows."
      ]
    }
  ],
  education: [
    {
      institution: "KR's SN College, Valanchery",
      degree: "B.Sc. Computer Science",
      period: "2021 – 2024"
    }
  ],
  certifications: [
    {
      title: "Full Stack Development Course",
      issuer: "Tegrand Infotech",
      period: "2024 – 2025"
    }
  ]
};
