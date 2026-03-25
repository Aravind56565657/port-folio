export const projects = [
  {
    title: 'Drowsiness Detection System',
    description: 'Real-time monitoring using facial landmarks and head tilt analysis to identify driver fatigue (98% accuracy).',
    tags: ['Python', 'OpenCV', 'SVM', 'MLP'],
    liveUrl: null,
    sourceUrl: 'https://github.com/Vyshnavi-kommu/Drowsy_detection',
  },
  {
    title: 'Sentiment Analysis AI',
    description: 'BERT-based emotion classification achieving 92.5% accuracy with GPU-accelerated inference.',
    tags: ['NLP', 'Transformers', 'BERT', 'PyTorch'],
    liveUrl: null,
    sourceUrl: null,
  },
]

export const skillGroups = [
  { title: 'Programming & Web', skills: ['Python', 'Java', 'HTML', 'CSS', 'SQL'] },
  { title: 'AI & Engineering', skills: ['NLP', 'Deep Learning', 'OOPS', 'DSA', 'Operating Systems'] },
  { title: 'Data & Tools', skills: ['Data Analysis', 'ETL Basics', 'Documentation', 'Testing'] },
  { title: 'Soft Skills', skills: ['Critical Thinking', 'Decision Making', 'Project Ownership'] },
]

/**
 * Certifications – add image paths for each cert.
 * Place images in public/certificates/
 */
export const certifications = [
  { title: 'Data Analytics', issuer: 'Deloitte', image: '/certificates/deloitee.jpeg' },
  { title: 'AWS Cloud Foundations', issuer: 'AWS', image: '/certificates/aws.jpeg' },
  { title: 'AI Fundamentals', issuer: 'IBM', image: '/certificates/ibm.jpeg' },
  { title: 'Zero Trust Associate', issuer: 'Zscaler', image: '/certificates/zscaler.jpeg' },
]

/**
 * Beyond the Code – personal narrative, philosophy, interests.
 */
export const about = {
  mission:
    "AI and Data Science Engineering graduate with strong analytical and technical skills, seeking an Engineering Analyst Trainee role to support data-driven decision-making.",
  education: {
    degree: "B.Tech in CSE (Data Science)",
    college: "R.V.R. & J.C. COLLEGE OF ENGINEERING",
    cgpa: "8.98",
  },
  focus: [
    "NLP & Deep Learning",
    "Data Engineering & ETL",
    "Full-stack AI systems",
  ],
  drive: [
    {
      icon: "🚀",
      title: "Impact over hype",
      text: "I care about solving real problems — from data analysis to AI-driven insights — not chasing buzzwords.",
    },
    {
      icon: "📚",
      title: "Continuous Learning",
      text: "Technology evolves fast. I stay updated with the latest in AI and data engineering to build better systems.",
    },
    {
      icon: "⚡",
      title: "Efficiency First",
      text: "Optimizing data pipelines and training models for speed and accuracy is my core focus.",
    },
  ],
  beyond: {
    headline: "When I'm not coding",
    items: [
      "Exploring AI research papers",
      "Contributing to technical communities",
      "Optimizing data workflows",
    ],
  },
}

export const experience = [
  {
    title: 'Data Engineer Intern',
    org: 'AWS, AICTE',
    period: 'Jan – March 2025',
    tags: ['Data Pipelines', 'ETL', 'AWS'],
    points: [
      'Optimized data pipelines, improving processing efficiency by 30% and reducing latency by 15% in real-time systems.',
      'Conducted performance benchmarking of ETL workflows, identifying bottlenecks and reducing job runtime by 25%.',
      'Managed and transformed over 2TB of structured and unstructured datasets for business insights.',
    ],
  },
  {
    title: 'AI - ML Intern',
    org: 'Google, AICTE',
    period: 'April – June 2024',
    tags: ['Machine Learning', 'Neural Networks', 'Python'],
    points: [
      'Tuned machine learning models that achieved over 92% accuracy on real-world classification tasks.',
      'Optimized neural networks, improving performance across 4+ diverse datasets.',
      'Performed error analysis and feature engineering to improve model robustness and consistency.',
    ],
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

/** Profile photo path - place your image in public/profile.jpg */
export const profileImage = '/profile.jpg'

export const contact = {
  email: 'kommuvyshnavi28@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/kommu-vyshnavi-759a80290/',
  github: 'https://github.com/Vyshnavi-kommu',
}
