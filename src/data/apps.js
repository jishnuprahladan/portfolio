// All projects. Apps with `ios` or `play` links are live on the stores.
// Icons and screenshots live in /public/img and were taken from the official store listings.
const B = import.meta.env.BASE_URL;
const shots = (id, n) => Array.from({ length: n }, (_, i) => `${B}img/shots/${id}_${i + 1}.jpg`);

export const APPS = [
  {
    id: 'doctorg', name: 'Doctor-G', sub: 'EMR for doctors', cat: 'Medical', plat: 'iOS & Android',
    g: ['#38bdf8', '#1d4ed8'], ic: 'cross', img: `${B}img/icons/doctorg.jpg`, shots: shots('doctorg', 5),
    ios: 'https://apps.apple.com/app/id1612639601',
    play: 'https://play.google.com/store/apps/details?id=com.grapeshms.doctorsg',
    desc: 'An Electronic Medical Records app for healthcare professionals to manage OP/IP workflows, patient records, prescriptions, lab reports, clinical notes and medical imaging.',
    tech: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    feat: ['OP/IP workflows', 'Patient records', 'Prescriptions', 'Lab reports', 'Medical imaging', 'Real-time chat', 'Push notifications', 'PDF sharing', 'GPS navigation', 'AI-assisted features'],
  },
  {
    id: 'vedha', name: 'Vedha', sub: 'Pharmacy management', cat: 'Medical', plat: 'iOS & Android',
    g: ['#2dd4bf', '#0b3b36'], ic: 'pill', img: `${B}img/icons/vedha.jpg`, shots: shots('vedha', 4),
    ios: 'https://apps.apple.com/app/id6504753905',
    play: 'https://play.google.com/store/apps/details?id=com.grapeshms.vedha',
    desc: 'A pharmacy management app covering medicine inventory, prescriptions, OP/IP patient support, medicine location tracking, PDF reports and delivery management.',
    tech: ['Flutter', 'GetX', 'Firebase'],
    feat: ['Medicine inventory', 'Prescription management', 'OP/IP support', 'Medicine location tracking', 'PDF reports', 'Delivery management', 'Availability notifications'],
  },
  {
    id: 'goffice', name: 'G-Office', sub: 'Digital workplace', cat: 'Productivity', plat: 'iOS & Android',
    g: ['#8b5cf6', '#3b0f5c'], ic: 'folder', img: `${B}img/icons/goffice.jpg`, shots: shots('goffice', 4),
    ios: 'https://apps.apple.com/app/id6505055884',
    play: 'https://play.google.com/store/apps/details?id=com.grapeshms.gofficeandroid',
    desc: 'A digital workplace app for managing employees, assigning tasks, sending emails, real-time notifications, and securely storing, editing and sharing office documents.',
    tech: ['Flutter', 'Firebase'],
    feat: ['Employee management', 'Task assignment', 'Email', 'Real-time notifications', 'Secure documents', 'Image & PDF editing'],
  },
  {
    id: 'nsd', name: 'NSD', sub: 'Nursing superintendent dashboard', cat: 'Medical', plat: 'iOS & Android',
    g: ['#e879f9', '#a21caf'], ic: 'chart', img: `${B}img/icons/nsd.jpg`, shots: shots('nsd', 3),
    ios: 'https://apps.apple.com/app/id6740258368',
    play: 'https://play.google.com/store/apps/details?id=com.grapeshms.nsd',
    desc: 'A dashboard for real-time hospital monitoring, nursing staff management, patient workflow tracking and operational reporting.',
    tech: ['Flutter', 'GetX'],
    feat: ['Real-time monitoring', 'Nursing staff management', 'Patient workflow tracking', 'Operational reports'],
  },
  {
    id: 'nice', name: 'N.I.C.E.', sub: 'Warehouse management', cat: 'Business', plat: 'Android',
    g: ['#34d399', '#3b82f6'], ic: 'box', img: `${B}img/icons/nice.png`, shots: shots('nice', 4),
    play: 'https://play.google.com/store/apps/details?id=com.manayillconsulting.nice',
    desc: 'New Inventory Control Enterprises: a warehouse management app for US-based material and inventory operations, with barcode generation and Wi-Fi label printing.',
    tech: ['Flutter', 'Riverpod', 'Clean Architecture'],
    feat: ['Stock intake', 'Shelving', 'Returns', 'Inventory tracking', 'Barcode scanning', 'Locator management', 'Catalog management', 'Real-time stock control', 'Wi-Fi label printing'],
  },
  {
    id: 'genie', name: 'Genie', sub: 'Voice-first full stack app', cat: 'Full stack', plat: 'iOS & Android',
    g: ['#facc15', '#3b2a1a'], ic: 'mic', img: `${B}img/icons/genie.jpg`, shots: shots('genie', 5),
    ios: 'https://apps.apple.com/app/id6741776608',
    play: 'https://play.google.com/store/apps/details?id=com.manayillconsulting.genie',
    desc: 'A full stack product with a web app, a mobile app and a backend: REST APIs, authentication and responsive UI, plus voice recognition and text-to-speech.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Flutter', 'GetX'],
    feat: ['Web app', 'Mobile app', 'REST APIs', 'Authentication', 'Voice recognition', 'Text-to-speech'],
  },
  {
    id: 'construct', name: 'Construction', sub: 'Construction management', cat: 'Business', plat: 'Private client app',
    g: ['#facc15', '#b45309'], ic: 'crane',
    desc: 'A construction management app for client management, worker attendance, material management and financial accounting, with real-time sync and advanced sorting and filtering.',
    tech: ['Flutter', 'Provider', 'Firebase Realtime DB'],
    feat: ['Client management', 'Worker attendance', 'Materials', 'Financial accounting', 'Real-time sync', 'Sorting & filtering'],
  },
];

export const isLive = (a) => Boolean(a.ios || a.play);
export const LIVE = APPS.filter(isLive);
export const grad = (a) => `linear-gradient(140deg,${a.g[0]},${a.g[1]})`;
export const tint = (a) =>
  `linear-gradient(160deg,color-mix(in srgb,${a.g[0]} 30%,var(--card)),color-mix(in srgb,${a.g[1]} 16%,var(--card)))`;
