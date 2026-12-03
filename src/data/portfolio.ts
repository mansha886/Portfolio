export type ProjectCategory = 'All' | 'Web & UI/UX' | 'AI & Data' | 'Systems';

export interface SkillItem {
  name: string;
  iconKey:
    | 'c'
    | 'java'
    | 'python'
    | 'php'
    | 'javascript'
    | 'html5'
    | 'css3'
    | 'responsive'
    | 'uiux'
    | 'graphic'
    | 'aftereffects'
    | 'nuke'
    | 'mocha'
    | 'ai'
    | 'ml'
    | 'data'
    | 'security';
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  statusLabel: string;
  shortDescription: string;
  fullBrief: string;
  learningGoals: string[];
  technologies: string[];
  thumbnail?: string;
  isPlaceholder: boolean;
  liveDemoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  imageUrl?: string;
  credentialUrl?: string;
  notes: string;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName: 'brain' | 'chart' | 'pen' | 'cpu' | 'music' | 'camera';
}

export const PROFILE = {
  name: 'Manisha Puri',
  monogram: 'MP',
  email: 'purimanisha941@gmail.com',
  whatsapp: '9765306809',
  location: 'Kathmandu, Nepal',
  availability: 'Open to Learning Opportunities & Collaborations',
  cvUrl: '/assets/aistudio/Manisha_Puri_CV_1f4082f8.pdf',
  heroPortrait: 'https://i.postimg.cc/mD7FvfFp/profile.jpg',
  aboutImage: '/src/assets/images/about_workspace_still_1796226497142.jpg',
  socials: {
    github: 'https://github.com/mansha886',
    linkedin: 'https://www.linkedin.com/in/manisha-puri-6b688131a/',
    facebook: 'https://www.facebook.com/manisa.puri.460900',
    whatsapp: 'https://wa.me/9779765306809',
    email: 'mailto:purimanisha941@gmail.com',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational syntax, logic building, and multi-paradigm problem solving.',
    items: [
      {name: 'C', iconKey: 'c', focus: 'Structured programming & memory fundamentals'},
      {name: 'Java', iconKey: 'java', focus: 'Object-oriented design principles'},
      {name: 'Python', iconKey: 'python', focus: 'Scripting, data exploration & AI foundations'},
      {name: 'PHP', iconKey: 'php', focus: 'Server-side web scripting'},
      {name: 'JavaScript', iconKey: 'javascript', focus: 'Interactive browser logic'},
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Crafting semantic, accessible, and fluid cross-device interfaces.',
    items: [
      {name: 'HTML5', iconKey: 'html5', focus: 'Semantic document architecture'},
      {name: 'CSS3', iconKey: 'css3', focus: 'Modern layouts, Grid & Flexbox'},
      {name: 'JavaScript', iconKey: 'javascript', focus: 'DOM interaction & dynamic UI'},
      {name: 'Responsive Web Design', iconKey: 'responsive', focus: 'Fluid mobile-to-desktop grids'},
    ],
  },
  {
    id: 'design',
    title: 'Design & Creative Tools',
    subtitle: 'Visual hierarchy, motion composition, and human-centered interfaces.',
    items: [
      {name: 'UI/UX Design', iconKey: 'uiux', focus: 'Wireframing, flows & typography'},
      {name: 'Graphic Design', iconKey: 'graphic', focus: 'Editorial composition & visual systems'},
      {name: 'Adobe After Effects', iconKey: 'aftereffects', focus: 'Motion design & keyframing'},
      {name: 'Nuke', iconKey: 'nuke', focus: 'Node-based visual compositing'},
      {name: 'Mocha', iconKey: 'mocha', focus: 'Planar tracking & rotoscoping'},
    ],
  },
  {
    id: 'emerging',
    title: 'Emerging Technologies',
    subtitle: 'Active academic exploration in intelligent systems and secure computing.',
    items: [
      {name: 'Artificial Intelligence', iconKey: 'ai', focus: 'Intelligent agents & applied concepts'},
      {name: 'Machine Learning', iconKey: 'ml', focus: 'Pattern recognition & model foundations'},
      {name: 'Data Analytics', iconKey: 'data', focus: 'Exploratory analysis & visual storytelling'},
      {name: 'Cybersecurity', iconKey: 'security', focus: 'Security fundamentals & safe architecture'},
    ],
  },
];

/**
 * Editable Project Showcase Array
 * Replace `isPlaceholder`, descriptions, `thumbnail`, `liveDemoUrl`, and `githubUrl`
 * as you complete and publish new builds.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Web & UI/UX',
    statusLabel: 'Editable Placeholder · Active Concept',
    shortDescription:
      'An editorial-style personal space designed to present creative technology experiments, academic growth, and visual design work with clarity.',
    fullBrief:
      'Planned and structured around warm editorial minimalism, responsive CSS architecture, and accessible dual-theme contrast. Built to evolve continuously alongside BSc.CSIT coursework and personal explorations.',
    learningGoals: [
      'Modular React + TypeScript component architecture',
      'Accessible light and dark color token systems',
      'Editorial typography pairing and visual pacing',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    thumbnail: '/src/assets/images/project_portfolio_mockup_1796226497170.jpg',
    isPlaceholder: true,
    featured: true,
  },
  {
    id: 'data-visualization-dashboard',
    title: 'Data Visualization Dashboard',
    category: 'AI & Data',
    statusLabel: 'Editable Placeholder · Planned Build',
    shortDescription:
      'An interactive exploratory analytics workspace focused on transforming raw tabular datasets into readable, calm visual narratives.',
    fullBrief:
      'A planned data analytics project aimed at cleaning real-world open datasets in Python and presenting interactive charts, trend comparisons, and filterable summaries in the browser.',
    learningGoals: [
      'Exploratory data analysis and metric normalization',
      'Clear chart labeling and tabular numeric alignment',
      'Bridging Python data workflows with clean web UI',
    ],
    technologies: ['Python', 'Data Analytics', 'JavaScript', 'CSS3'],
    thumbnail: '/src/assets/images/project_data_dashboard_1796226498612.jpg',
    isPlaceholder: true,
  },
  {
    id: 'ai-powered-application',
    title: 'AI-Powered Application',
    category: 'AI & Data',
    statusLabel: 'Editable Placeholder · Exploration',
    shortDescription:
      'An experimental prototype exploring how lightweight machine learning workflows and natural language interfaces can assist everyday study tasks.',
    fullBrief:
      'Designed as a focused learning sandbox to understand model inference, prompt structuring, and intuitive feedback loops without overwhelming the user interface.',
    learningGoals: [
      'Understanding practical AI/ML integration patterns',
      'Designing transparent, human-friendly AI states',
      'Handling latency, errors, and validation cleanly',
    ],
    technologies: ['Python', 'AI / ML', 'TypeScript', 'REST APIs'],
    thumbnail: '/src/assets/images/project_ai_conceptual_1796226497961.jpg',
    isPlaceholder: true,
  },
  {
    id: 'responsive-web-application',
    title: 'Responsive Web Application',
    category: 'Web & UI/UX',
    statusLabel: 'Editable Placeholder · Planned Build',
    shortDescription:
      'A mobile-first multi-screen web application crafted to practice fluid grid layouts, clean navigation patterns, and interactive DOM state.',
    fullBrief:
      'Created as a hands-on exercise in translating UI wireframes into responsive HTML5, CSS3, and JavaScript components that adapt gracefully from mobile phones to widescreen displays.',
    learningGoals: [
      'Mobile-first breakpoints and fluid spacing scales',
      'Keyboard accessibility and focus management',
      'Clean semantic markup and fast rendering',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    thumbnail: '/src/assets/images/project_responsive_web_1796226498668.jpg',
    isPlaceholder: true,
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Systems',
    statusLabel: 'Editable Placeholder · Academic Concept',
    shortDescription:
      'A structured academic record organizer for managing student profiles, course enrollments, and semester schedules with clarity.',
    fullBrief:
      'An academic software concept designed to strengthen core fundamentals in relational data modeling, CRUD workflows, and clean administrative form design using web and backend languages.',
    learningGoals: [
      'Structured CRUD operations and input validation',
      'Relational data modeling for academic entities',
      'Clear tabular presentation and search filtering',
    ],
    technologies: ['PHP', 'Java', 'HTML5', 'CSS3'],
    isPlaceholder: true,
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bsc-csit',
    period: '2024 – 2029',
    degree: 'Bachelor of Science in Computer Science and Information Technology (BSc.CSIT)',
    field: 'Tribhuvan University · Currently in 4th Semester',
    institution: 'Padma Kanya Multiple Campus',
    location: 'Kathmandu, Nepal',
    highlights: [
      'Building core foundations in C, Java, data structures, web technologies, and computational theory.',
      'Exploring intersections between human-centered UI/UX design, artificial intelligence, and data analytics.',
    ],
  },
  {
    id: 'plus-two',
    period: '2022 – 2024',
    degree: 'Higher Secondary Education (+2)',
    field: 'Physical Science · Graduated June 2024',
    institution: 'KIST College & SS',
    location: 'Kathmandu, Nepal',
    highlights: [
      '12th Grade: GPA 3.60/4.00 (Perfect 4.0/4.0 in Computer Science).',
      '11th Grade: GPA 3.79/4.00 (Perfect 4.0/4.0 in Computer Science) · 10th Grade: GPA 3.60/4.00.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'python-bootcamp',
    title: 'Python BootCamp 3.0 – Introduction to Programming Using Python',
    issuer: 'Bootcamp Program',
    focus: 'Programming Foundations',
    imageUrl: 'https://i.postimg.cc/VLR3WJ5Y/38.png',
    notes: 'Covered Python syntax, control flow, functions, and introductory problem solving.',
  },
  {
    id: 'cybersecurity-softwarica',
    title: 'Cybersecurity Fundamentals',
    issuer: 'Softwarica',
    focus: 'Security Awareness',
    imageUrl: 'https://i.postimg.cc/x8wjncDc/20250211-213431.avif',
    notes: 'Introduced core security concepts, threat landscapes, and defensive computing habits.',
  },
  {
    id: 'pre-foundation-ismt',
    title: 'Pre-Foundation Cyber Security',
    issuer: 'ISMT',
    focus: 'Cybersecurity Basics',
    imageUrl: 'https://i.postimg.cc/6pY3G6Cz/20250211-213349.avif',
    notes: 'Explored foundational networking safety, digital hygiene, and security principles.',
  },
  {
    id: 'ai-for-starters',
    title: 'AI for Starters',
    issuer: 'Sunway College Kathmandu',
    focus: 'Artificial Intelligence',
    imageUrl: 'https://i.postimg.cc/DzrXD3Gx/20250211-213420.avif',
    notes: 'Introductory workshop on AI concepts, real-world use cases, and intelligent systems.',
  },
  {
    id: 'web-designing-sagarmatha',
    title: 'Web Designing',
    issuer: 'Sagarmatha Engineering',
    focus: 'Front-End & Layout',
    imageUrl: 'https://i.postimg.cc/hjGt0k1P/20250211-213407.avif',
    notes: 'Hands-on training in structuring responsive web pages with HTML, CSS, and layout craft.',
  },
  {
    id: 'office-handling',
    title: 'Computer Office Handling Package',
    issuer: 'Foundational Computing',
    focus: 'Productivity & Documentation',
    imageUrl: 'https://i.postimg.cc/RZrqzb4p/20250211-213357.avif',
    notes: 'Practical proficiency in documentation, spreadsheets, presentations, and digital workflows.',
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Understanding how models learn patterns and augment human creativity responsibly.',
    category: 'Inquiry',
    iconName: 'brain',
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    description: 'Turning messy observations into clear visual stories and thoughtful insights.',
    category: 'Analysis',
    iconName: 'chart',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & Creative Design',
    description: 'Crafting calm, intuitive interfaces where typography and spacing guide attention.',
    category: 'Craft',
    iconName: 'pen',
  },
  {
    id: 'tech-innovation',
    title: 'Technology & Innovation',
    description: 'Following how emerging tools reshape software, visual media, and everyday life.',
    category: 'Curiosity',
    iconName: 'cpu',
  },
  {
    id: 'music-travel',
    title: 'Music & Travel',
    description: 'Finding rhythm, fresh perspectives, and inspiration across new places and playlists.',
    category: 'Perspective',
    iconName: 'music',
  },
  {
    id: 'photography-nature',
    title: 'Photography & Exploring Nature',
    description: 'Observing natural light, quiet landscapes, and composition through a lens.',
    category: 'Observation',
    iconName: 'camera',
  },
];
