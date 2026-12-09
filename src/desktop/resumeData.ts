export const desktopApps = [
  { id: 'projects', label: 'Projects', color: '#b29873' },
  { id: 'experience', label: 'Experience', color: '#859b91' },
  { id: 'skills', label: 'Skills', color: '#8d9dac' },
  { id: 'education', label: 'Education', color: '#afa08b' },
  { id: 'about', label: 'About', color: '#b68c7c' },
  { id: 'contact', label: 'Contact', color: '#a69bb2' },
] as const
export type AppId = typeof desktopApps[number]['id']

// Content transcribed from the user's existing Downloads/Resume/resume.tex.
export const experience = [
  { title: 'AI Intern', organization: 'HG Insights', dates: 'May–Aug 2026', description: 'Data engineering & full-stack AI applications', points: [
    'Built a React/TypeScript review app with FastAPI and PostgreSQL on AWS, with sub-second fuzzy search across 200K+ product matches and approvals synchronized with Databricks.',
    'Engineered a weekly PySpark/SQL pipeline aggregating 4.2B signal rows into scored company-topic records across 21K B2B topics.',
    'Increased intent-curation throughput over 20-fold, from 1K to 20K+ entries per week, with AI-assisted human review.',
  ] },
  { title: 'Undergraduate Research Assistant', organization: 'University of Wisconsin–Madison', dates: 'Sep 2025–May 2026', description: 'Machine learning & model serving', points: [
    'Built an end-to-end Python pipeline for EEG preprocessing and neural-network phonetic classification.',
    'Improved Mandarin phonetic accuracy from 64% to 81%.',
    'Deployed an MCP server for lab-network classifier inference through Claude Code without local ML setup.',
  ] },
  { title: 'Software Engineering Intern', organization: 'HG Insights', dates: 'May–Dec 2025', description: 'Backend engineering & multi-agent systems', points: [
    'Built a Python/LangGraph backend with Amazon SQS for asynchronous analysis of SEC filings and web content.',
    'Normalized 15M+ rows into a 180-class taxonomy, improving completeness from 20% to 100%, and built ChromaDB-backed RAG.',
    'Developed BERT-based NLP components with Hugging Face Transformers and deployed inference on AWS.',
  ] },
  { title: 'Product Intern, Data Science', organization: 'Aeries Technology', dates: 'May–Aug 2024', description: 'Event-driven automation & prompt-injection defense', points: [
    'Built Python AI agents for resume analysis and job-specific candidate ranking in a recruiting application.',
    'Implemented prompt-injection checks and ChromaDB-backed RAG for grounded evaluation.',
  ] },
]

export const projects = [
  { title: 'The Big Screen', dates: 'Sep 2026–Present', description: 'Live at UW–Madison', points: [
    'A faculty-commissioned game platform for Morgridge Hall’s large-format lobby display, with FastAPI/WebSockets, QR-paired phone controllers, and phone audio.',
    'React/TypeScript admin dashboard with controller design, JSON configuration, and SQLite usage analytics.',
    'Playwright compatibility checks and iframe-focus fixes that restored all four tested controls in a student game.',
  ], technologies: ['React', 'TypeScript', 'FastAPI', 'WebSockets', 'Playwright'] },
  { title: 'Isthmus', dates: 'Oct 2026', description: '2nd place · C3 AI Accelerator Hackathon', points: [
    'A digital twin of Madison’s road network for EMS response planning during floods, storms, and game days.',
    'Dijkstra routing over OpenStreetMap data with automatic rerouting around simulated closures and congestion.',
    'Interactive 3D scenario comparisons built with React/TypeScript and C3 Code.',
  ], technologies: ['React', 'TypeScript', 'JavaScript', 'OpenStreetMap', 'C3 Code'] },
  { title: 'Wisconsin Racing', dates: 'Jan 2025–Present', description: 'Steering-wheel firmware · Formula SAE', points: [
    'STM32 steering-wheel firmware in C/C++ for real-time driver telemetry and CAN bus communication.',
    'Top scores for steering-column design and driver interaction, contributing to a 1st-place Design finish at FSAE Michigan 2026.',
  ], technologies: ['C', 'C++', 'STM32', 'CAN bus'] },
]

export const skills = [
  { label: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C/C++', 'HTML/CSS'] },
  { label: 'Frameworks & data', items: ['React', 'FastAPI', 'PostgreSQL', 'SQLite', 'PySpark', 'Databricks'] },
  { label: 'Cloud & testing', items: ['AWS Lambda', 'SQS', 'ECR', 'Bedrock', 'Docker', 'Git', 'CI/CD', 'pytest', 'Playwright'] },
  { label: 'AI & development', items: ['LangGraph', 'PyTorch', 'Hugging Face Transformers', 'RAG', 'ChromaDB', 'MCP', 'Claude Code', 'Codex'] },
]
