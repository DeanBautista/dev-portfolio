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
  role: "Full-Stack Developer Intern",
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
  slug: "bulsu-space",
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
  detailsHref: "/projects/bulsu-space",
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
  name: "Job Tracker: full-stack web app for managing a job search from wishlist to offer",
  slug: "job-tracker",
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
    alt: "Job Tracker Kanban board",
  },
  links: {
    details: "/projects/job-tracker",
    live: "https://job-tracker-six-tan.vercel.app/",
    code: "https://github.com/DeanBautista/JobTracker",
  },
};

export const projects = [
  {
    meta: "FULL STACK CMS",
    name: "DevCore CMS",
    slug: "devblog",
    summary:
      "A personal CMS blog platform with an admin dashboard for writing, managing and publishing posts in Markdown, served on a public-facing site.",
    tags: ["React.js", "Zustand", "Tailwind CSS", "Express.js", "MySQL", "JWT", "Cloudinary"],
    tone: "mint",
    image: { src: "/images/devcore-main-image.jpg", alt: "DevCore CMS homepage" },
    links: {
      details: "/projects/devblog",
      live: "https://devcore-cms-dean.vercel.app/",
      code: "https://github.com/DeanBautista/devcore-cms",
    },
  },
  {
    meta: "AI-POWERED WEB APP",
    name: "ResuMatch",
    slug: "resumatch",
    summary:
      "An AI resume screening tool that compares uploaded resumes against a job description, scores the match and generates a downloadable report. Uses Groq with Gemini as a fallback.",
    tags: ["PHP", "JavaScript", "Tailwind CSS", "MySQL", "Groq API", "Gemini API", "Puppeteer"],
    tone: "peach",
    image: { src: "/images/resumatch-main-image.jpg", alt: "ResuMatch resume matching homepage" },
    links: {
      details: "/projects/resumatch",
      live: "http://resumatch.byethost5.com/",
      code: "https://github.com/DeanBautista/ResuMatch",
    },
  },
  {
    meta: "FULL STACK WEB APP",
    name: "FlavorFind",
    slug: "flavorfind",
    summary:
      "A recipe discovery platform with ingredient-based search, user collections and built-in cooking timers. React frontend backed by a RESTful Node.js API.",
    tags: ["React.js", "Tailwind CSS", "Express.js", "MongoDB", "JWT", "Cloudinary", "Postman"],
    tone: "sky",
    image: { src: "/images/flavor-find-main-image.jpeg", alt: "FlavorFind recipe discovery homepage" },
    links: {
      details: "/projects/flavorfind",
      live: "https://flavor-find-wfrv.vercel.app/",
      code: "https://github.com/DeanBautista/FlavorFind",
    },
  },
];

export const projectDetails = {
  "bulsu-space": {
    lead: "A social platform for BulSU's students, faculty and admin that also keeps the university connected with its alumni.",
    highlights: [
      { title: "Alumni stay connected", text: "Graduates keep their accounts and can invite alumni from before the system existed, so the network grows on its own." },
      { title: "8 user types, one rule set", text: "Role-based Firestore security rules covering 8 distinct user types, with a responsive React UI across 6 platform views." },
      { title: "Built-in messaging", text: "Messenger-style private and group chats with pinned messages, reactions, attachments and seen status." },
    ],
    images: [
      { label: "Community dashboard", src: null, alt: "BulSU Space student community dashboard", caption: "The student community dashboard" },
      {
        label: "Spaces",
        src: "/images/bulsu_space/bulsu-1.png",
        alt: "Spaces page showing groups members can join and interact in",
        caption: "Spaces: join a group to open it, then post and interact with other members",
      },
      {
        label: "Batch account creation",
        src: "/images/bulsu_space/bulsu-2.png",
        alt: "Batch account creation page for uploading an Excel file",
        caption: "Batch account creation: Super Admin and Registrar upload an Excel file to create many accounts at once",
      },
      {
        label: "Messages",
        src: "/images/bulsu_space/bulsu-3.png",
        alt: "Private chat showing a pinned message and reactions",
        caption: "Messages: private and group chats with pinned messages, reactions and attachments",
      },
    ],
  },
  "job-tracker": {
    name: "Job Tracker",
    lead: "A full stack app that runs a job search from one Kanban board, with a dashboard showing where applications stall.",
    highlights: [
      { title: "Kanban with history", text: "Nine stages with drag-and-drop ordering. Every stage change is logged and feeds a funnel dashboard." },
      { title: "Secure and private", text: "Email verification, Google and GitHub OAuth, and per-user data isolation. Tested with Jest and Supertest in CI." },
      { title: "Designed schema", text: "14 MySQL tables with Knex migrations, and indexes on the main queries checked with EXPLAIN." },
    ],
    images: [
      { label: "Kanban board", src: null, alt: "Kanban board with nine stages", caption: "Drag an application between the nine stages" },
      { label: "Funnel dashboard", src: "/images/job_application_tracker/job-tracker-2.png", alt: "Job application dashboard with reminders, application metrics, a funnel and weekly activity charts", caption: "Funnel built from the stage history log" },
      { label: "Sign-in", src: "/images/job_application_tracker/job-tracker-1.jpeg", alt: "Job Tracker sign-in page with email, Google and GitHub options", caption: "Email verification plus Google and GitHub sign-in" },
      {
        label: "Dashboard page in dark mode",
        src: "/images/job_application_tracker/job-tracker-dashboard-darkmode.jpg",
        alt: "Job Tracker dashboard page in dark mode",
        caption: "Dashboard page in dark mode",
      },
      {
        label: "Board page in dark mode",
        src: "/images/job_application_tracker/job-tracker-board-darkmode.jpg",
        alt: "Job Tracker board page in dark mode",
        caption: "Board page in dark mode",
      },
    ],
  },
  flavorfind: {
    lead: "A recipe discovery platform where you search by the ingredients you already have, save recipes to collections and cook with built-in timers.",
    highlights: [
      { title: "Search by ingredient", text: "Find recipes from what's already in your kitchen instead of browsing by dish name." },
      { title: "Collections and timers", text: "Save recipes into your own collections and run cooking timers while you follow along." },
      { title: "React and a REST API", text: "A React frontend on a Node and Express API, with MongoDB, JWT auth and Cloudinary for images." },
    ],
    images: [
      { label: "Recipe search", src: null, alt: "Ingredient-based recipe search", caption: "Search by the ingredients you have" },
      {
        label: "Saved recipes",
        src: "/images/flavorfind/flavo-find-2.jpeg",
        alt: "FlavorFind profile with recipe, like and review counts and saved recipe cards",
        caption: "Profile overview with saved recipes, likes and reviews",
      },
      {
        label: "Recipe search results",
        src: "/images/flavorfind/flavor-find-1.jpeg",
        alt: "Recipe results with category and difficulty filters and sorting controls",
        caption: "Debounced live search across recipes, ingredients and cuisines, with filters and sorting",
      },
    ],
  },
  resumatch: {
    lead: "An AI resume screening tool that compares a resume with a job description, scores the match and produces a downloadable report.",
    highlights: [
      { title: "Match scoring", text: "Upload a resume, add a job description and get a score for how well they line up." },
      { title: "Two AI providers", text: "Groq handles the analysis, with Gemini as a fallback if it fails." },
      { title: "Downloadable report", text: "Results come as a report you can download and share." },
    ],
    images: [
      { label: "Upload and analyze", src: null, alt: "Resume upload screen", caption: "Upload a resume and a job description" },
      { label: "Results report", src: "/images/resumatch/resumatch-1.png", alt: "Resume analysis report with an 85% match score, skills breakdown, strengths and gaps", caption: "Match score with the downloadable report" },
    ],
  },
  devblog: {
    lead: "A personal CMS blog with an admin dashboard for writing and publishing posts, and a public site that shows them.",
    highlights: [
      { title: "Admin dashboard", text: "Create, edit and publish posts from one place, with a Markdown editor." },
      { title: "Public site", text: "Only published posts appear on the public-facing blog." },
      { title: "Full stack, end to end", text: "React and Zustand on the front, an Express and MySQL API behind it, Cloudinary for media and JWT for admin login." },
    ],
    images: [
      { label: "Public blog", src: null, alt: "Public-facing blog", caption: "The public-facing site" },
      { label: "Admin dashboard", src: "/images/devblog/devblog-1.jpeg", alt: "DevCore CMS admin dashboard showing post, view and tag engagement metrics", caption: "Post publishing metrics, readership and tag engagement" },
    ],
  },
};

export const getProject = (slug) => {
  const base = [featured, capstone, ...projects].find((p) => p.slug === slug);
  if (!base) return null;

  const detail = projectDetails[slug];
  const images = detail.images.map((img, i) =>
    i === 0 && !img.src && base.image?.src
      ? { ...img, src: base.image.src, alt: base.image.alt || img.alt }
      : img
  );

  return { ...base, ...detail, images };
};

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
  resume: "/pdf/Dean-Paolo-Bautista_Resume.pdf",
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
