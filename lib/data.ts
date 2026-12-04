export const personalInfo = {
  name: "Intezar Hussain",
  title: "Full Stack Developer",
  tagline: "Full Stack Developer building scalable web products and LLM-powered applications",
  bio: "Full Stack Developer with 5+ years of experience shipping web products with JavaScript/TypeScript across React.js frontends and Node.js / NestJS backends, backed by PostgreSQL and MongoDB. Hands-on experience building LLM-powered features in real products using the OpenAI API, LangChain, RAG, embeddings, and pgvector.",
  email: "malikintezar709@gmail.com",
  phone: "+92 307 3849709",
  linkedin: "https://www.linkedin.com/in/intezar-hussain-3247191b0/",
  github: "",
  location: "Lahore, Pakistan",
  education: "BSCS - University of South Asia, Lahore (2013 - 2017)",
  yearsExperience: 5,
  projectsCount: 6,
  award: "Best Performance of the Year (2023) - Xeven Solutions",
};

export const skills = {
  frontend: [
    { name: "React.js" },
    { name: "Redux Toolkit" },
    { name: "Context API" },
    { name: "Tailwind CSS" },
    { name: "Bootstrap" },
    { name: "jQuery" },
    { name: "HTML5" },
    { name: "CSS3" },
  ],
  backend: [
    { name: "Node.js" },
    { name: "Express.js" },
    { name: "NestJS" },
    { name: "Laravel" },
    { name: "TypeScript" },
    { name: "JavaScript (ES6+)" },
    { name: "PHP" },
    { name: "REST API Design" },
    { name: "RBAC" },
    { name: "PostgreSQL" },
    { name: "MongoDB" },
    { name: "MySQL" },
  ],
  tools: [
    { name: "AWS" },
    { name: "Git" },
    { name: "Python" },
    { name: "Database Design" },
    { name: "OOP" },
    { name: "Clean Code" },
  ],
  ai: [
    { name: "OpenAI API" },
    { name: "LangChain" },
    { name: "RAG" },
    { name: "Embeddings" },
    { name: "pgvector" },
    { name: "Text Chunking" },
    { name: "Prompt Engineering" },
  ],
};

export const experiences = [
  {
    company: "ZAPTA Technologies",
    location: "Lahore, Pakistan",
    role: "Senior Full Stack Developer",
    period: "Nov 2024 - Present",
    highlights: [
      "Build AI-powered features using Python, LangChain, embeddings, and LLM APIs in client products",
      "Develop and maintain full stack applications for international clients, including Volartech (fintech) and Insyteful (workforce learning platform)",
      "Build REST APIs and backend modules with Node.js, NestJS, and Laravel, integrated with responsive React.js frontends",
      "Design database schemas and business workflows for multi-role platforms with role-based access control",
    ],
  },
  {
    company: "Xeven Solutions",
    location: "Lahore, Pakistan",
    role: "Full Stack Web Developer (Laravel & MERN)",
    period: "Jul 2022 - Oct 2024",
    highlights: [
      "Joined the augmentation team and worked as both Senior Laravel Developer and MERN Developer on client projects",
      "Built REST APIs using Node.js, Express.js, NestJS, and Laravel",
      "Developed interactive, responsive user interfaces using React.js, JSX, and CSS, with state managed through Redux, Redux Toolkit, and Context API",
      "Received the Best Performance of the Year award (2023)",
    ],
  },
  {
    company: "Evonicsoft",
    location: "Pakistan",
    role: "Senior PHP (Laravel) Developer / Team Lead",
    period: "Feb 2021 - Jun 2022",
    highlights: [
      "Joined a product-based software company as a PHP/Laravel developer and was promoted to Team Lead within 5 months",
      "Led the team and managed multiple projects through the full development and deployment cycle",
    ],
  },
  {
    company: "Solutions Wave Pvt. Ltd.",
    location: "Pakistan",
    role: "Associate Web Developer",
    period: "Jan 2021 - Jun 2022",
    highlights: [
      "Worked on an ERP system, building modules such as Accounting and CRM",
      "Applied OOP principles to write clean, efficient code and contributed to database design",
    ],
  },
];

export const projects = [
  {
    title: "Volartech - Fintech Platform",
    description:
      "Multi-role platform for corporates, suppliers, and banks. Corporates create RFPs and purchase orders and assign them to suppliers, who generate invoices against them. Includes an Accounts module for cash-flow management and a Bank module for loans and RFF (Request for Financing), with role-based workflows for each party.",
    tags: ["Fintech", "Full Stack", "RBAC", "Invoicing", "ZAPTA Technologies"],
    featured: true,
  },
  {
    title: "BookMind - RAG-Based Book Q&A Assistant",
    description:
      "RAG assistant that answers questions from a library of books. Book text is split into overlapping chunks, embedded, and stored in PostgreSQL with pgvector; relevant chunks are retrieved by vector similarity search and passed to the LLM so answers stay grounded in the book content.",
    tags: ["Python", "LangChain", "pgvector", "PostgreSQL", "RAG"],
    featured: true,
  },
  {
    title: "Zeal Driven AI",
    description:
      "AI platform where users upload PDF documents; the system reads the document, generates a report, and lets users ask follow-up questions to explore it in more detail.",
    tags: ["LLM", "AI", "PDF Analysis"],
    url: "https://zealdrivensolutions.ai/",
  },
  {
    title: "Insyteful - Workforce Learning Platform",
    description:
      "Workforce learning and people-management platform. Built modules such as Position Management and People Directory with role-based access control, bulk CSV user import, and REST API integration.",
    tags: ["Full Stack", "RBAC", "REST APIs", "ZAPTA Technologies"],
    url: "http://qa.insyteful.ai/",
  },
  {
    title: "Iqbal Hospital Management System",
    description:
      "Hospital management system covering OPD, IPD, laboratory, and other hospital operations.",
    tags: ["Healthcare", "Full Stack", "Xeven Solutions"],
    url: "https://iqbalhospital.xeventechnologies.com/",
  },
  {
    title: "Feasta - Food Ordering Website",
    description:
      "UK-based online food ordering website, live in production. Worked on both the frontend and backend.",
    tags: ["Full Stack", "E-commerce", "Production"],
    url: "https://feasta.co.uk/home",
  },
];

export const navItems = ["About", "Skills", "Experience", "Projects", "Contact"];
