export const CONTACT = {
  email: 'jishnuprahladan@gmail.com',
  phone: '+91 77363 47872',
  tel: '+917736347872',
  linkedin: 'https://www.linkedin.com/in/jishnu-prahladan-11354a219',
  github: 'https://github.com/jishnuprahladan',
};

const B = import.meta.env.BASE_URL;

export const RESUMES = [
  { label: 'Flutter Developer', sub: 'Mobile · Android & iOS', href: `${B}resume/Jishnu-Prahladan-Flutter-Developer-Resume.pdf` },
  { label: 'Full Stack MERN Developer', sub: 'React · Node.js · MongoDB', href: `${B}resume/Jishnu-Prahladan-Full-Stack-MERN-Resume.pdf` },
];

// What you're looking for. Edit freely; `notice` is shown only when filled in (e.g. '30 days', 'Immediate').
export const AVAILABILITY = {
  roles: 'Flutter & Full Stack (MERN) roles',
  location: 'Bengaluru · Open to remote',
  notice: '',
};

// Shown first in Skills; everything else sits behind "Show all".
export const CORE_SKILLS = [
  'Flutter', 'Dart', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs',
  'JWT & Google Auth', 'GetX · Riverpod · Provider', 'Odoo / Zoho / eBay APIs', 'Play Store & App Store release',
];

export const HIGHLIGHTS = [
  ['Flutter', 'Fl', '#skills'], ['React', 'Re', '#skills'], ['Node.js', 'No', '#skills'],
  ['MongoDB', 'Mo', '#skills'], ['Firebase', 'Fb', '#skills'], ['GetX · Riverpod', 'St', '#skills'],
  ['APIs', 'API', '#backend'], ['AI tools', 'AI', '#skills'], ['Live apps', '6', '#apps'],
];

export const SKILLS = [
  ['Mobile', 'Mo', ['Flutter', 'Dart', 'Custom Widgets', 'Responsive UI', 'Android', 'iOS', 'Cross-Platform']],
  ['State & architecture', 'St', ['GetX', 'Provider', 'Riverpod', 'Clean Architecture']],
  ['Frontend', 'Fe', ['React.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'CSS', 'Responsive Design']],
  ['Backend & APIs', 'Be', ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'JWT Authentication', 'Google Sign-In', 'API Design & Integration', 'JSON']],
  ['Integrations & SaaS', 'In', ['Odoo APIs', 'Zoho APIs', 'eBay APIs', 'Seller Ledger API', 'Multi-tenant Architecture', 'Third-party API Integration']],
  ['App store release', 'Rs', ['Google Play Console', 'App Store Connect', 'Android App Signing (Keystore)', 'iOS Certificates & Provisioning Profiles', 'Android App Bundle (AAB)', 'Xcode Archive', 'Store Listings & Review']],
  ['Databases', 'Db', ['MongoDB', 'MongoDB Cloud', 'Mongoose', 'PostgreSQL', 'Firebase Realtime DB']],
  ['Firebase', 'Fb', ['Authentication', 'Realtime Database', 'Cloud Messaging', 'Push Notifications']],
  ['Mobile features', 'Mf', ['Barcode Scanning', 'PDF Generation', 'Real-Time Chat', 'GPS Navigation', 'Voice Recognition', 'Text-to-Speech', 'Wi-Fi Label Printing']],
  ['Languages', 'La', ['JavaScript', 'TypeScript', 'Python', 'Dart']],
  ['Tools & cloud', 'To', ['Git', 'GitHub', 'Postman', 'Swagger', 'DigitalOcean']],
  ['AI-assisted development', 'AI', ['Claude Code', 'OpenAI Codex', 'Cursor', 'Google Gemini', 'GitHub Copilot']],
  ['Core competencies', 'Cc', ['Full Stack Development', 'RESTful API Design', 'State Management', 'Secure Data Handling', 'Performance Optimization', 'Real-Time Data Sync', 'Version Control']],
];

export const EXPERIENCE = [
  ['MC', 'Full Stack & Mobile Developer (MERN, Flutter)', 'Manayil Consulting, Bengaluru · Nov 2024 – Present', [
    'Built a multi-tenant Node.js + MongoDB backend (cloud database, hosted on DigitalOcean) with JWT and Google authentication.',
    'Integrated Odoo, Zoho, eBay and Seller Ledger APIs into one backend that serves web and mobile apps.',
    'Signed and released Genie on the App Store and Google Play, and N.I.C.E. on Google Play.',
    'Build scalable web applications using React, Node.js and MongoDB.',
    'Design and integrate RESTful APIs for web and mobile frontends.',
    'Optimize application performance and ensure secure data handling.',
    'Contribute to both frontend and backend following best coding practices.',
  ]],
  ['FL', 'Flutter / Full Stack Developer (Freelance)', 'Oct 2025 – Nov 2025', [
    'Delivered a cross-platform Flutter app with Provider state management, responsive interfaces and a scalable architecture.',
  ]],
  ['GI', 'Flutter Developer (Full Stack Engineer)', 'Grapes Innovative Solutions, Thrissur · Jun 2023 – Oct 2024', [
    'Developed and maintained cross-platform Android and iOS apps in Flutter.',
    'Integrated RESTful APIs with GetX and Provider state management.',
    'Used Firebase for authentication, real-time database and push notifications.',
    'Designed responsive, reusable custom Flutter widgets.',
    'Signed and released Doctor-G, Vedha, G-Office and NSD on Google Play and the App Store, working with cross-functional teams.',
  ]],
  ['LT', 'MEAN Stack Development Intern', 'Luminar Technolab · Aug 2022 – Feb 2023', []],
];

export const EDUCATION = [
  ['Master of Computer Applications (MCA)', 'University of Calicut, Thenhipalam, Kerala · 2019 – 2022'],
  ['Bachelor of Computer Science', 'Sree Kerala Varma College, Thrissur, Kerala · 2016 – 2019'],
  ['Higher Secondary (Computer Science)', 'Vivekodayam, Thrissur, Kerala · 2014 – 2016'],
];

// Backend orbit: platforms the multi-tenant backend connects to, and the apps it serves.
export const PLATFORMS = [
  { name: 'Odoo', sub: 'Full Odoo API integration', color: '#714b67', mark: 'O' },
  { name: 'Zoho', sub: 'Zoho platform integration', color: '#e42527', mark: 'Z' },
  { name: 'eBay', sub: 'eBay marketplace', color: '#0064d2', mark: 'eB' },
  { name: 'Seller Ledger', sub: 'Bookkeeping for online sellers', color: '#0f766e', mark: 'SL' },
];
export const CLIENTS = [
  { name: 'Flutter apps', sub: 'Android & iOS', color: '#1d4ed8', mark: 'FL' },
  { name: 'React apps', sub: 'Dashboards & portals', color: '#0e7490', mark: 'RE' },
];
