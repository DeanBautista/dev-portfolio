export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact", cta: true },
];

export const services = [
  { no: "01", title: "Interfaces", tech: "React · TypeScript · Tailwind" },
  { no: "02", title: "APIs", tech: "Node.js · Express · REST" },
  { no: "03", title: "Data & Cloud", tech: "MongoDB · MySQL · Firebase" },
];

export const badgeDetails = [
  { term: "Layers", value: "UI · API · DB · Ops" },
  { term: "Stack", value: "React · Node · MERN" },
  { term: "Grad", value: "BSIT · 2026" },
  { term: "Status", value: "Open to work" },
];

export const contactInfo = {
  basedIn: "Hagonoy, Bulacan, PH",
  timeZone: "Asia/Manila",
  utc: "UTC+8",
  languages: "English · Filipino",
  workSetup: "Flexible",
};

export const about = {
  title:
    "I'm a full stack developer who likes owning a feature from the database schema all the way to the button you click.",
  body:
    "My internship put me on a real development team, working from requirements and design mockups, building APIs and refactoring an existing codebase without breaking what already worked. Leading development on my capstone taught me the same lessons from the other side: scoping a product, splitting work across a team and getting it built and deployed on time. Outside of both, I build my own projects to practice owning everything end to end, from the schema I design to the interface I build and the app I deploy.",
};

export const education = {
  pill: "EDUCATION",
  degree: "BS Information Technology",
  school: "Bulacan State University · Hagonoy Campus · 2022 – 2026",
  details: [
    { term: "Focus", value: "Web and Mobile Development" },
    { term: "Based in", value: "Bulacan, Philippines" },
    { term: "Open to", value: "On-site · Hybrid · Remote" },
  ],
};

export const experience = {
  org: "BulSU Planning & Development Office",
  logo: "/images/bulsu-pdo-icon.jpg",
  role: "Software Development Intern",
  period: "Jan 2026 – Apr 2026 · 4 months",
  location: "Malolos, Bulacan",
  heading: "What I worked on",
  summary:
    "Worked on the office's web platform for form submissions, helping extend it from a single-office setup to one where requests move through approvals across multiple offices.",
  impact: [
    "Developed and validated **14 RESTful API endpoints** with role-based access control, separating admin and user permissions for authentication and authorization.",
    "Refactored the database schema and updated **15+ frontend and backend files** to support multi-office, sequential approval workflows for form submissions.",
    "Translated **Figma mockups** and functional requirements into responsive React pages and reusable UI components shared across the platform.",
  ],
  stats: [
    { value: "14", label: "API endpoints" },
    { value: "15+", label: "files refactored" },
    { value: "2", label: "permission roles" },
  ],
  tags: ["React.js", "Zustand", "Node.js", "Express.js", "Tailwind CSS", "MongoDB", "Docker"],
  gallery: [
    {
      label: "PMES landing page",
      caption: "PMES landing page",
      src: "/images/pmes-1.png",
      alt: "Performance Monitoring and Evaluation System landing page",
    },
    {
      label: "PMES sign-in page",
      caption: "PMES sign-in page",
      src: "/images/pmes-2.png",
      alt: "Performance Monitoring and Evaluation System sign-in page",
    },
  ],
};

export const capstone = {
  label: "CAPSTONE PROJECT",
  name: "BulSU Space",
  summary:
    "A social platform for Bulacan State University's students, faculty and admin that also keeps the university connected with its alumni. Graduates keep their accounts after they leave, and can invite alumni who graduated before the system existed, so the alumni network grows on its own.",
  badges: [
    { icon: "compass", text: "Lead Developer" },
    { icon: "timer", text: "2 semesters" },
    { icon: "shield", text: "8 user types" },
  ],
  problem:
    "The university had no single place for its community to connect, and no reliable way to keep track of alumni after graduation.",
  role: "Lead developer. Owned the frontend build, the security rules and the authentication flow.",
  impact: [
    "Engineered responsive UI from design mockups in React and Tailwind across **6 platform views**.",
    "Designed role-based Firestore security rules across **8 distinct user types**.",
    "Implemented **MFA verification** with automated email delivery via Firebase Cloud Functions.",
  ],
  tags: ["React.js", "TypeScript", "Tailwind CSS", "Firebase", "Azure"],
  detailsHref: "/capstone.html", // change to "/capstone" if you add a router
  privateNote: "Repo private (university policy)",
  image: {
    label: "capstone screenshot",
    src: "/images/bulsu-main-image.png",
    alt: "BulSU Space student community dashboard",
  },
};

export const featured = {
  sticker: "★ Featured project",
  meta: "FULL STACK WEB APP · 2026",
  name: "Job Application Tracker",
  summary:
    "A job search tracker with a drag-and-drop Kanban board, automatic reminders and a funnel dashboard. React frontend backed by a RESTful Express API and MySQL.",
  impact: [
    "Built a **Kanban board with 9 stages** and drag-and-drop ordering, where every stage change is saved to a history log that powers a funnel dashboard.",
    "Implemented **secure auth** (email verification, Google/GitHub OAuth) with per-user data isolation, covered by Jest and Supertest tests running in a **CI pipeline** on every push.",
    "Designed a **14-table MySQL schema** with Knex migrations and indexes on the main queries, verified with EXPLAIN.",
  ],
  tags: ["React.js", "Tailwind CSS", "Express.js", "MySQL", "Knex.js", "JWT", "Cloudinary", "Jest", "Supertest", "Postman"],
  image: {
    label: "job tracker screenshot",
    src: "/images/job-tracker-board.png",
    alt: "Job Application Tracker Kanban board",
  },
    links: {
      details: "/projects/job-tracker.html",
      live: "https://job-tracker-six-tan.vercel.app/",
      code: "https://github.com/DeanBautista/JobTracker",
    },
};

export const projects = [
  {
    meta: "FULL STACK WEB APP",
    name: "FlavorFind",
    summary:
      "A recipe discovery platform with ingredient-based search, user collections and built-in cooking timers. React frontend backed by a RESTful Node.js API.",
    tags: ["React.js", "Tailwind CSS", "Express.js", "MongoDB", "JWT", "Cloudinary", "Postman"],
    tone: "sky",
    image: { src: "/images/flavor-find-main-image.jpeg", alt: "FlavorFind recipe discovery homepage" },
    links: {
      details: "/projects/flavorfind.html",
      live: "https://flavor-find-wfrv.vercel.app/",
      code: "https://github.com/DeanBautista/FlavorFind",
    },
  },
  {
    meta: "AI-POWERED WEB APP",
    name: "ResuMatch",
    summary:
      "An AI resume screening tool that compares uploaded resumes against a job description, scores the match and generates a downloadable report. Uses Groq with Gemini as a fallback.",
    tags: ["PHP", "JavaScript", "Tailwind CSS", "MySQL", "Groq API", "Gemini API", "Puppeteer"],
    tone: "peach",
    image: { src: "/images/resumatch-main-image.jpg", alt: "ResuMatch resume matching homepage" },
    links: {
      details: "/projects/resumatch.html",
      live: "https://resumatch.cu.ma/",
      code: "https://github.com/DeanBautista/ResuMatch",
    },
  },
  {
    meta: "FULL STACK CMS",
    name: "DevBlog",
    summary:
      "A personal CMS blog platform with an admin dashboard for writing, managing and publishing posts in Markdown, served on a public-facing site.",
    tags: ["React.js", "Zustand", "Tailwind CSS", "Express.js", "MySQL", "JWT", "Cloudinary"],
    tone: "mint",
    image: { src: "/images/devcore-main-image.jpg", alt: "DevCore CMS homepage" },
    links: {
      details: "/projects/devblog.html",
      live: "https://devblog-lemon.vercel.app/",
      code: "https://github.com/DeanBautista/devblog",
    },
  },
];

export const stack = {
  groups: [
    {
      title: "Frontend",
      tag: "UI",
      tone: "sky",
      items: [
        { name: "React.js", level: "daily" },
        { name: "TypeScript", level: "daily" },
        { name: "JavaScript (ES6+)", level: "daily" },
        { name: "Tailwind CSS", level: "daily" },
        { name: "Zustand", level: "used" },
        { name: "HTML5 & CSS3", level: "daily" },
      ],
    },
    {
      title: "Backend",
      tag: "API",
      tone: "peach",
      items: [
        { name: "Node.js", level: "daily" },
        { name: "Express.js", level: "daily" },
        { name: "REST APIs", level: "daily" },
        { name: "Knex.js", level: "used" },
        { name: "PHP · Laravel", level: "used" },
        { name: "Groq · Gemini APIs", level: "used" },
      ],
    },
    {
      title: "Data & Cloud",
      tag: "DB · OPS",
      tone: "lav",
      items: [
        { name: "MongoDB", level: "daily" },
        { name: "MySQL", level: "daily" },
        { name: "Firebase", level: "used" },
        { name: "Cloudinary", level: "used" },
        { name: "Vercel", level: "used" },
        { name: "Azure · Aiven", level: "used" },
      ],
    },
    {
      title: "Tools",
      tag: "WORKFLOW",
      tone: "mint",
      items: [
        { name: "Git & GitHub", level: "daily" },
        { name: "Postman", level: "daily" },
        { name: "Docker", level: "used" },
        { name: "Jest", level: "used" },
        { name: "Supertest", level: "used" },
        { name: "CI pipelines", level: "used" },
      ],
    },
  ],
  also: "Java · Python · C# · .NET",
};

const gmailCompose = (to, subject = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}`;

export const links = {
  github: "https://github.com/DeanBautista",
  linkedin: "https://www.linkedin.com/in/dean-paolo-bautista-6145083ba/",
  email: gmailCompose("deanpaolo.bautista@gmail.com", "Saw your portfolio, let's connect"),
  resume: "/Dean-Bautista-CV.pdf",
};

export const contact = {
  lead:
    "Hiring for a development or software engineering role, or have a project in mind? My inbox is open and I usually reply within a day.",
  email: "deanpaolo.bautista@gmail.com",
};


export const contactLinks = [
    { label: "Email", href: links.email, icon: "→", external: true },
  { label: "GitHub", href: links.github, icon: "↗", external: true },
  { label: "LinkedIn", href: links.linkedin, icon: "↗", external: true },
  { label: "Resume", href: links.resume, icon: "↓", download: true },
];

// same links as the badge back, in the order the footer shows them
export const socialLinks = ["GitHub", "LinkedIn", "Resume", "Email"].map((label) =>
  contactLinks.find((link) => link.label === label)
);

export const moreProjectsHref = "https://github.com/your-username?tab=repositories";

export const barcodePattern = [3,2,5,2,2,4,3,2,6,2,3,3,2,5,2,4,2,3,5,2,3,2,4,3,2,5,3,2,4,2];
