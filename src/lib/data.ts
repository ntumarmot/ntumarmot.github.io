export const personalInfo = {
  name: "Yuan-Hsiang Huang",
  nickname: "Oliver",
  title: "Information Management Student",
  subtitle: "Operations Research · Data Science · Machine Learning · Deep Learning · Software Engineering",
  university: "National Taiwan University",
  email: "oliver20050304@gmail.com",
  location: "Taipei, Taiwan",
  phone: "+886-939-966-954",
  github: "https://github.com/ntumarmot",
  linkedin: "https://www.linkedin.com/in/oliver-huang-047767331/",
  bio: "A passionate Information Management student at NTU with a strong foundation in optimization, data science, and software engineering. I enjoy solving complex real-world problems through mathematical modeling and algorithmic thinking.",
};

export const education = [
  {
    school: "National Taiwan University",
    degree: "Bachelor of Business Administration in Information Management (BBA in Information Management)",
    period: "Sep. 2023 – June 2027 (expected)",
    location: "Taipei, Taiwan",
    gpa: "3.86 / 4.3 (overall)",
    courses: [
      "Programming Design",
      "Data Structure and Algorithm",
      "Operating System",
      "Operations Research",
      "Computer Networking",
      "Database Management",
      "Linear Algebra",
      "Statistics",
      "Introduction to Text Mining",
      "Information Retrieval and Text Mining",
      "Machine Learning: Engineering Applications and Techniques",
      "Data Analysis and Machine Learning with Python",
      "Web App Development",
    ],
    highlight: "Strengths in data science, operations research, and information retrieval",
  },
];

export const experience = [
  {
    org: "Taiwan Academy of Banking and Finance",
    role: "Intern, FinTech Development Center, Financial Research Institute",
    period: "Jun. 2026 – Aug. 2026",
    location: "Taipei, Taiwan",
    bullets: [
      "Contributed to the academy's customer-service RAG architecture; audited hundreds of FAQ entries and helped define routing among verbatim answers, constrained generation, and human handoff.",
      "Took over FinTutor for financial certification practice: moved to the official question bank, focused the tutor on single-question explanations, and added safeguards, a mobile layout, and handoff documentation.",
      "Improved aptitude-test clustering by separating overall score level from each person's relative trait profile, producing more stable and interpretable clusters.",
      "Designed and delivered two sessions on ChatGPT Work, skills, and prompt writing for approximately 20 non-technical employees.",
    ],
  },
  {
    org: "Department of Information Management, National Taiwan University",
    role: "Teaching Assistant · Programming Design (First-Year Core Course)",
    period: "Aug. 2026 – Dec. 2026",
    location: "Taipei, Taiwan",
    bullets: [
      "Supported more than 60 first-year students with little to no prior programming experience in building foundational C++ programming and problem-solving skills.",
      "Served as one of two teaching assistants in weekly classes, answering questions and helping prepare test cases, grade assignments and exams, and invigilate.",
    ],
    resourceUrl: "https://github.com/ntumarmot/PD-tutorials",
  },
  {
    org: "NTU AI Club",
    role: "Technical Department · Teaching Team Member",
    period: "July 2026 – Feb. 2027",
    location: "Taipei, Taiwan",
    bullets: [
      "Designed and taught a hands-on RAG workshop that turned raw PDFs into a traceable retrieval pipeline, guiding members from text chunking and embeddings to evidence-grounded AI answers.",
      "Helped students with technical questions during AI Club lectures.",
    ],
    resourceUrl: "/en/courses/rag",
    resourceLabel: "Explore the RAG workshop",
  },
  {
    org: "NTU Mystery Club",
    role: "Visual Design Officer",
    period: "Mar. 2025 – Present",
    location: "Taipei, Taiwan",
    bullets: [
      "Designed promotional graphics for club meetings approximately every two weeks during academic semesters.",
      "Managed and maintained the club's public image through consistent visual branding.",
    ],
  },
];

export const projects = [
  {
    id: "mip-production",
    title: "Multi-stage Production Planning Optimization",
    subtitle: "Factory Data Integration & Scheduling Systems",
    period: "March 2026 – Present",
    status: "In Progress",
    statusColor: "yellow",
    description:
      "Converting Huachi's work orders, product specifications, and machine data into scheduling parameters, while building tools for machine allocation, capacity calibration, and feasibility validation.",
    bullets: [
      "Organized work orders, product specifications, machine capabilities, and processing rates into a repeatable company-data preprocessing flow.",
      "Derived setup time C_S, processing time C_P, and available station hours U from wire diameter, head type, length, and machine compatibility.",
      "Built a Python and HiGHS machine-allocation tool that converts station targets into machine tasks and reports shortages, utilization, and overtime needs.",
      "Added schedule-feasibility checks, unit tests, and capacity backtesting for inventory, capacity, setup, and machine-specification constraints.",
      "Reconciled legacy orders with new schedulable work orders, including duplicate resolution, scrap-rate adjustments, and field documentation.",
    ],
    tags: ["Python", "HiGHS", "Data Preprocessing", "Production Scheduling", "Capacity Analysis"],
    icon: "⚙️",
    github: null,
    demo: null,
    caseStudy: "/projects/seberon",
    image: "/projects/seberon/machine_1.jpg",
    imageAlt: "Header machines on the Huachi factory floor",
  },
  {
    id: "ubike",
    title: "U-Bike Reallocation Project",
    subtitle: "Collaborative Operations Research",
    period: "April 2025 – June 2025",
    status: "Completed",
    statusColor: "green",
    description:
      "Collaborated with an international team to solve YouBike supply-demand imbalances across the NTU campus by optimizing dynamic reallocation via worker scheduling.",
    bullets: [
      "Collaborated with an international team to solve YouBike supply-demand imbalances across NTU campus.",
      "Engineered a data pipeline using Python to process raw trip logs, extracting hourly demand and utilizing KMeans clustering to analyze usage patterns.",
      "Formulated a MIP and developed scalable O(jdp) greedy heuristic algorithms with Python and Gurobi to minimize unmet demand and worker costs.",
      "Achieved near-optimal reallocation schedules — heuristic outperformed naive baselines by significantly reducing unmet demand with ~0.2s runtime on 48,000+ records.",
    ],
    tags: ["Python", "Gurobi", "KMeans", "Greedy Algorithm", "Data Pipeline"],
    icon: "🚲",
    github: null,
    demo: null,
    caseStudy: null,
  },
  {
    id: "hci-research",
    title: "Navigational HCI Research",
    subtitle: "Maximization Tendencies & Google Maps",
    period: "Feb. 2025 – June 2025",
    status: "Completed",
    statusColor: "green",
    description:
      "Conducted mixed-methods research to investigate how cognitive decision-making styles (Maximizers vs. Satisficers) influence user interactions with navigation tools.",
    bullets: [
      "Conducted mixed-methods research (Online Survey n=84, Email Interviews n=5) on cognitive decision-making styles in navigation tools.",
      "Performed data wrangling and statistical analysis using single and multiple linear regression models to evaluate behavioral traits.",
      "Found that multiple-choice frequency was the only significant variable in the individual regressions; documented that the overall multiple regression model was not statistically significant.",
    ],
    tags: ["Python", "Statistical Analysis", "Regression", "HCI", "Research"],
    icon: "🗺️",
    github: null,
    demo: null,
    caseStudy: null,
  },
  {
    id: "bible-reader",
    title: "Pure Bible Reader",
    subtitle: "Full-Stack Web App · PWA",
    period: "2026",
    status: "Completed",
    statusColor: "green",
    description:
      "A clean, mobile-friendly Bible reader supporting Traditional Chinese (CUV) and English (KJV), built as a Progressive Web App installable on iOS and Android.",
    bullets: [
      "Built a full-featured Bible reader supporting Traditional Chinese (CUV) and English (KJV) translations with complete 66-book navigation and chapter switching.",
      "Implemented font scaling and six colour themes for a comfortable and personalised reading experience.",
      "Added keyword search with jump-to-chapter functionality and auto-saves reading progress via localStorage.",
      "Deployed as a PWA — users can install it on iPhone or Android as a native-like app directly from the browser.",
    ],
    tags: ["JavaScript", "HTML", "CSS", "PWA", "localStorage"],
    icon: "📖",
    github: "https://github.com/ntumarmot/bible-web-app",
    demo: "https://ntumarmot.github.io/bible-web-app/",
    caseStudy: null,
  },
];

export const skills = {
  programming: [
    { name: "C++", level: 70 },
    { name: "Python", level: 90 },
    { name: "SQL", level: 75 },
    { name: "Java", level: 60 },
  ],
  tools: ["Git", "GitHub", "GitLab", "uv", "Notion", "Markdown", "HackMD"],
  aiTools: ["Codex", "Claude Code"],
  packages: ["NumPy", "Pandas", "scikit-learn", "NLTK", "Matplotlib", "Gurobi"],
  languages: [
    { lang: "Mandarin", level: "Native", flag: "🇹🇼" },
    { lang: "English", level: "Fluent · TOEIC 940 · TOEFL 103", flag: "🇺🇸" },
    { lang: "Japanese", level: "JLPT N5 · Listening 60/60", flag: "🇯🇵" },
  ],
};
