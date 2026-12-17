// All portfolio content lives here. Edit this file to update the site.

export const person = {
  name: "Akash S",
  title: "Frontend developer",
  location: "Dindigul, Tamil Nadu, India",
  email: "devakash.ac@gmail.com",
  github: "https://github.com/devakash2005",
  linkedin: "https://www.linkedin.com/in/akash-s-15aa7b280",
  resume: "/Akash_S_Resume.pdf",
  photo: "/img/profile.webp",
};

export const nav = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const skills = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { group: "Programming", items: ["Python", "Java", "C"] },
  { group: "Backend and database", items: ["Node.js (basics)", "SQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Google Antigravity", "Figma", "Marvel App"] },
  { group: "Used on PneumoVision", items: ["Capacitor", "FastAPI", "TensorFlow", "PostgreSQL"] },
];

export const projects = [
  {
    id: "pneumovision",
    name: "PneumoVision",
    kind: "Pneumonia detection Android app",
    summary:
      "An app that classifies children's chest X-rays as normal or pneumonia and shows a confidence score.",
    points: [
      "React screens for image capture or upload, results and scan history, packaged as an Android APK with Capacitor.",
      "Connected to a FastAPI server running a DenseNet-121 model, with scan history stored per user in PostgreSQL.",
    ],
    results: [
      { value: "97.81%", label: "accuracy" },
      { value: "96.25%", label: "sensitivity" },
    ],
    resultNote: "Measured on 1,280 unseen test images, in a single pass.",
    note: "Built for learning. The app states that it is educational information, not a medical diagnosis.",
    stack: ["React.js", "Tailwind CSS", "Capacitor", "FastAPI", "TensorFlow", "PostgreSQL"],
    links: [{ label: "Backend on GitHub", href: "https://github.com/devakash2005/pneumonia-backend" }],
  },
  {
    id: "pos-admin",
    name: "POS Admin Panel",
    kind: "Admin dashboard, built with a team",
    summary:
      "The frontend of a point-of-sale admin panel for managing a catalog of products, variants and categories.",
    points: [
      "A dynamic sidebar, data tables and reusable components.",
      "Search and create, read, update and delete (CRUD) operations, with React Hooks managing state.",
    ],
    stack: ["React.js", "Ant Design"],
    links: [{ label: "Repository", href: "https://github.com/hari01-devv/admin-panel" }],
  },
  {
    id: "footstep",
    name: "Footstep Power Generation System",
    kind: "Arduino hardware project",
    summary:
      "A working model that turns footsteps into electrical energy. Piezoelectric sensors feed a breadboard circuit, and an Arduino Uno shows the output on an LCD.",
    points: [],
    stack: ["Arduino Uno", "Piezoelectric sensors", "LCD display", "Breadboard circuit"],
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/devakash2005/footstep-power-generation-system",
      },
    ],
  },
];

export const otherWork = [
  {
    name: "Real-time vehicle tracking system",
    meta: "Smart India Hackathon 2023",
    text: "Led the team to the national-level final round in Vijayawada with a prototype that tracks vehicles through CCTV feeds for theft recovery.",
  },
  {
    name: "Login page and to-do list",
    meta: "HTML, CSS, JavaScript",
    text: "Form validation, plus add, edit and delete task features built with DOM manipulation and Flexbox.",
  },
];

export const about = {
  paragraphs: [
    "I'm an MCA student at The Gandhigram Rural Institute, building responsive web interfaces with React.js, JavaScript, HTML and CSS.",
    "My biggest project so far is PneumoVision, where I built the React app and connected it to a deep-learning model on a FastAPI server. I also led our team to the national-level final of Smart India Hackathon 2023.",
    "I'm looking for a frontend developer internship.",
  ],
  facts: [
    { label: "Languages", value: "Tamil (fluent), English (intermediate)" },
    { label: "Working style", value: "Teamwork, time management, leadership, effective communication, critical thinking" },
  ],
};

export const education = [
  {
    degree: "Master of Computer Applications",
    school: "The Gandhigram Rural Institute (Deemed to be University)",
    years: "2025 to 2027",
    score: "CGPA 9.3",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "GTN Arts College, Madurai Kamaraj University",
    years: "2022 to 2025",
    score: "82%",
  },
  {
    degree: "High School",
    school: "Hayagreever's Kongunad Academy",
    years: "2021 to 2022",
    score: "75%",
  },
];

export const training = [
  { name: "Online Web Development Internship", meta: "Internshala, 2 weeks" },
  { name: "Entrepreneurship Bootcamp", meta: "3 days" },
];

export const achievement = {
  title: "Smart India Hackathon 2023",
  text: "National-level final round in Vijayawada, as team leader.",
};

export const certificates = [
  {
    title: "Introduction to Generative AI and Agents",
    issuer: "Microsoft",
    date: "April 2026",
    file: "/certificates/microsoft-generative-ai.pdf",
  },
  {
    title: "Introduction to Machine Learning Concepts",
    issuer: "Microsoft",
    date: "April 2026",
    file: "/certificates/microsoft-machine-learning.pdf",
  },
  {
    title: "Prompt Engineering for Everyone",
    issuer: "IBM, Cognitive Class",
    date: "February 2026",
    file: "/certificates/ibm-prompt-engineering.pdf",
  },
  {
    title: "TCS iON Career Edge: Young Professional",
    issuer: "TCS iON",
    date: "September 2024",
    file: "/certificates/tcs-ion-career-edge.pdf",
  },
  {
    title: "Smart India Hackathon 2023 participation",
    issuer: "Smart India Hackathon",
    date: "2023",
    file: "/certificates/smart-india-hackathon-2023.pdf",
  },
  { title: "AI Certification", issuer: "NoviTech R&D Pvt Ltd" },
  { title: "Python Course", issuer: "LinkedIn Learning" },
];
