export const profile = {
  name: 'Gurleen Singh',
  firstName: 'Gurleen',
  lastName: 'Singh',
  tagline: 'I turn complex ideas into practical products.',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gurleen-singh-877731387/' },
  { label: 'GitHub', href: 'https://github.com/gurleensinghh16' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/gurleensingh16/' },
]

export const about = {
  title: 'About me.',
  intro:
    'I’m an aspiring Full-Stack AI Engineer, driven by curiosity. I enjoy exploring new ideas, solving complex problems and turning concepts into useful digital experiences.',
  pointsTitle: 'What drives me',
  points: [
    { lead: 'Building & creating:', text: 'Turning ideas into practical, user-focused applications.' },
    { lead: 'Exploring AI:', text: 'Finding ways to bring intelligent features into modern software.' },
    { lead: 'Continuous growth:', text: 'Learning, experimenting and challenging myself to improve.' },
    { lead: 'Taking initiative:', text: 'Owning responsibility, collaborating and leading where I can.' },
  ],
}

export const card = {
  name: 'Gurleen Singh',
  role: 'Aspiring Full-Stack AI Engineer',
  email: 'gurleensinghh16@gmail.com',
  resume: './resume.pdf', // the file goes in the public folder
  skills: ['C++', 'JavaScript', 'React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Supabase'],
}

export const skills = [
  { title: 'Languages', items: ['C++', 'C', 'JavaScript'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'TypeScript'] },
  { title: 'Backend', items: ['Node.js', 'Express.js'] },
  { title: 'Database', items: ['SQL', 'MongoDB', 'Supabase'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Vite'] },
]

// screenshot: put it in src/assets/projects/ and name it like the slug
// links: leave '' until you have them, and the button stays hidden
export const projects = [
  {
    slug: 'nirikshak',
    title: 'NIRIKSHAK AI',
    text: 'An AI-powered regulatory inspection platform that uses OCR and image processing to extract packaged product information and automate Legal Metrology compliance validation.',
    tech: ['Python', 'PaddleOCR', 'OpenCV', 'React', 'Supabase'],
    live: '',
    github: '',
  },
  {
    slug: 'diet-store',
    title: 'The Diet Store',
    text: 'A supplement e-commerce platform featuring dynamic product listings, shopping cart, discount management and an admin dashboard for product and order management.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase'],
    live: 'https://thedietstorejind.in',
    github: '',
  },
  {
    slug: 'true-fitness',
    title: 'True Fitness',
    text: 'A modern fitness business website designed to establish an online presence, showcase fitness services and provide visitors with an engaging browsing experience.',
    tech: ['HTML','CSS','JavaScript','Supabase'],
    live: 'https://true-fitness.in',
    github: '',
  },
  {
    slug: 'webify',
    title: 'Webify',
    text: 'A collaborative digital agency website showcasing web development services, featured projects and business solutions through a modern, responsive interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    live: 'https://gurleensinghh16.github.io/Webify/',
    github: '',
  },
]
export const contact = {
  title: 'Let’s build something.',
  text: 'Have a project or an opportunity? Say hello.',
}