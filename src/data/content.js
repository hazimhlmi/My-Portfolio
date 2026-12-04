import divasCarRentalImg from '../assets/divas-car-rental.png'
import diplomaCertificate from '../assets/certificates/diploma.webp'
import deanSemester3 from '../assets/certificates/deans-sem-3.webp'
import deanSemester5 from '../assets/certificates/deans-sem-5.webp'
import matlabCertificate from '../assets/certificates/matlab.webp'
import powerBiCertificate from '../assets/certificates/power-bi.webp'
import pythonCertificate from '../assets/certificates/python.webp'
// ---------------------------------------------------------------
// All portfolio content lives here. Replace the dummy data with
// your real details — the layout updates automatically.
// ---------------------------------------------------------------
import galleryFtmkImg from '../assets/gallery-ftmk.jpg'
import faceAttendanceImg from '../assets/face-attendance.jpg'
import faceTicketImg from '../assets/face-ticket.png'
import utemNightMarketImg from '../assets/utem-night-market.jpg'

// Free CC0 sample clip used as a dummy video until you record your own.
const DUMMY_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export const navLinks = [
  { to: '/', label: 'Home', description: 'Overview of who I am and what I do.' },
  { to: '/about', label: 'About', description: 'Personal details, intro video and the values that guide me.' },
  { to: '/academic', label: 'Academic', description: 'My education journey from school to UTeM.' },
  { to: '/works', label: 'Works', description: 'Projects from coursework, competitions and freelance.' },
  { to: '/skills', label: 'Skills', description: 'Technical skills, personal qualities and kind words.' },
  { to: '/contact', label: 'Contact', description: 'Get in touch for internships, jobs or collaboration.' },
]

export const profile = {
  name: 'Hazim Hilmi',
  firstName: 'Hazim',
  initials: 'HH',
  role: 'Database Management Student',
  university: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  location: 'Kuala Terengganu, Terengganu',
  email: 'hilmihazim47@gmail.com',
  phone: '+60 12-345 6789',
  availability: 'Open for internship · From Sep 2027',
  heroLead:
    'I’m Hazim Hilmi, a Database Management student at UTeM from Kuala Terengganu who designs and builds data-driven, user-centred web and mobile experiences — from structured databases to clean interfaces.',
  intro:
    'I’m Hazim Hilmi bin A Rahim — a curious, detail-driven Database Management student at UTeM from Kuala Terengganu who enjoys turning complex data and messy problems into simple, usable interfaces.',
  shortBio:
    'I combine database management fundamentals and human-computer interaction principles with solid engineering. Every project starts with understanding the user and organising the data cleanly.',
  cv: import.meta.env.BASE_URL + 'cv.pdf',
  details: [
    { label: 'Full name', value: 'Hazim Hilmi bin A Rahim' },
    { label: 'Date of birth', value: '12 April 2005' },
    { label: 'Nationality', value: 'Malaysian' },
    { label: 'Location', value: '3278E Kampung Buluh Gading, 21200, Kuala Terengganu, Terengganu' },
    { label: 'Languages', value: 'Malay, English' },
    { label: 'Email', value: 'hilmihazim47@gmail.com' },
  ],
  stats: [
    { value: 3, suffix: '+', label: 'Years studying IT' },
    { get value() { return works.length }, suffix: '', label: 'Projects showcased' },
    { value: 3, label: 'Course certificates' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hazim-hilmi-b2383635b/', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/hazimhlmi', icon: 'github' },
    { label: 'Instagram', href: 'https://www.instagram.com/hzi3hlmi?knvt=MW1paWlwbGdxcnNwbg%3D%3D&utm_source=qr', icon: 'instagram' },
  ],
  story: [
    {
      title: 'From accounting to computer science',
      text: 'I studied accounting in secondary school, and my interest in technology goes back to primary school. After finishing school, I chose UTeM to pursue a Diploma in Computer Science.',
      recognition: {
        title: 'Dean’s List',
        detail: 'Semesters 3 and 5',
      },
    },
    {
      title: 'Why I chose Database Management',
      text: 'After completing my diploma, I continued at UTeM through direct entry into the Database Management degree programme. As technology keeps changing, I want to understand how applications organise, store and use the data people rely on.',
    },
    {
      title: 'Where I want to go next',
      text: 'I want to build a career in backend development, working on the systems that make websites and apps work behind the scenes. I enjoy breaking down complex problems and thinking through different ways to solve them.',
    },
  ],
  experience: [
    {
      id: 'furniture',
      title: 'Cabinet Maker Assistant',
      type: 'Part-time',
      description: 'I helped make kitchen cabinets, wardrobes, shoe racks and TV units.',
    },
    {
      id: 'admin',
      title: 'Administrative Assistant',
      type: 'Part-time',
      description: 'Supported day-to-day HR and administrative tasks using Microsoft Excel and PowerPoint.',
    },
    { id: 'hospitality', title: 'Catering & Banquet Staff', type: 'Part-time', description: 'Supported catering and banquets in a hotel setting.' },
  ],
  sports: {
    highlight: 'I represented my state in dragon boat racing at SUKMA and placed third in both the men’s 1,500 m and 500 m events.',
    events: ['1,500 m', '500 m'],
    hobbies: [
      { id: 'sports', title: 'On the court & field', activities: ['Badminton', 'Tennis', 'Football'] },
      { id: 'trails', title: 'On the trails', activities: ['Jogging', 'Hiking'] },
      { id: 'water', title: 'On the water', activities: ['Kayaking', 'Fishing', 'Swimming'] },
    ],
  },
  values: [
    { title: 'Users first', text: 'Good design starts by listening. I research before I build and test before I ship.' },
    { title: 'Keep it simple', text: 'Clear hierarchy, consistent patterns and fewer surprises make interfaces easier to use.' },
    { title: 'Always learning', text: 'Every project teaches something new — I treat feedback as fuel, not criticism.' },
  ],
}

export const education = [
  {
    period: '2025 – Now',
    level: 'Bachelor’s Degree',
    title: 'Bachelor of Computer Science (Database Management) with Honours',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    location: 'Melaka',
    description:
      'Focusing on database management, data modelling, human-computer interaction, web programming and software systems. Active in faculty tech events and hackathons.',
    result: 'CGPA 3.68',
    tags: ['Database Design', 'Database Administration', 'Advanced Database Programming', 'Software Engineering'],
  },
  {
    period: '2023 – 2026',
    level: 'Diploma',
    title: 'Diploma in Computer Science',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    location: 'Melaka',
    result: 'CGPA 3.39',
    description:
      'Built a strong foundation in programming, database fundamentals, networking and system analysis at FTMK, UTeM.',
    tags: ['Database Programming', 'Object-Oriented Programming', 'Web Programming', 'Networking'],
  },
  {
    period: '2018 – 2023',
    level: 'Secondary School',
    title: 'Sijil Pelajaran Malaysia (SPM)',
    institution: 'SMA Sultan Zainal Abidin Ladang',
    location: 'Kuala Terengganu, Terengganu',
    result: '5A, 1B+, 2B, 2C+',
    description: 'Sat for 10 subjects, earning an A in Bahasa Melayu, Mathematics, Science, Usul al-Din and Al-Syariah.',
    tags: ['SPM'],
  },
]

export const achievements = [
  { year: '2026', title: 'Diploma in Computer Science', image: diplomaCertificate, academic: true, text: 'UTeM · Conferred 11 March 2026.' },
  { year: '2025', title: 'Dean’s List · Semester 5', image: deanSemester5, academic: true, text: 'Diploma in Computer Science, UTeM · Session 2025/2026 (Semester 1).' },
  { year: '2025', title: 'Introduction to Power BI', image: powerBiCertificate, text: 'DataCamp · Completed 11 December 2025.' },
  { year: '2025', title: 'Introduction to Python', image: pythonCertificate, text: 'DataCamp · Completed 24 October 2025.' },
  { year: '2024', title: 'Dean’s List · Semester 3', image: deanSemester3, academic: true, text: 'Diploma in Computer Science, UTeM · Session 2024/2025 (Semester 1).' },
  { year: '2024', title: 'Introduction to Symbolic Math with MATLAB', image: matlabCertificate, text: 'MathWorks · Completed 22 May 2024.' },
]

const workEntries = [
  {
    id: 'gallery-of-ftmk',
    title: 'Gallery of FTMK',
    category: 'Web',
    year: '2026',
    role: 'Developer · Projek Diploma (PD)',
    duration: 'Diploma Final Year Project',
    device: 'laptop',
    colors: ['#16213e', '#0b0f19'],
    image: galleryFtmkImg,
    summary: 'An online platform displaying academic achievements, research, and innovative products from FTMK lecturers and students at UTeM.',
    description:
      'Built as my Projek Diploma (PD) at the Faculty of Information and Communication Technology (FTMK), UTeM. The web platform showcases faculty achievements and student/staff products with search, programme and category filters, an interactive Report & Analytics dashboard, and a campus contact page.',
    highlights: [
      'Searchable & filterable catalogue for Achievements and Products (PD, PSM, Research)',
      'Report & Analytics dashboard visualizing products by category and grant funding status',
      'Faculty highlights carousel, contact directory with embedded map, and admin login',
    ],
    tools: ['HTML & CSS', 'JavaScript', 'PHP', 'MySQL'],
    video: '/videos/gallery-ftmk-demo.mp4',
  },
  {
    id: 'face-recognition-attendance',
    title: 'Face Recognition Attendance & Ticketing System',
    category: 'Computer Vision',
    year: '2025',
    role: 'Developer · Internship Project',
    duration: 'Internship System',
    device: 'laptop',
    colors: ['#0f2922', '#06120f'],
    image: faceAttendanceImg,
    images: [
      { src: faceAttendanceImg, caption: 'Live Face Recognition Scan', fit: 'cover', position: '80% center' },
      { src: faceTicketImg, caption: 'Ticket Page After Recognition', fit: 'contain', bg: '#eef3fa' },
    ],
    summary: 'A web system that records student attendance using real-time face recognition, linking a camera feed to a MySQL database and providing a student ticket page.',
    description:
      'Built during my internship to automate student check-ins using computer vision. A live camera detects and matches student faces against stored encodings, logs approved attendance with cooldown protection to prevent duplicate records, connects to a MySQL database, and generates a ticket page for students.',
    highlights: [
      'Real-time face detection & recognition with bounding-box status feedback',
      'Live camera integration linked to a MySQL database with duplicate check-in cooldown',
      'Dedicated student ticket page paired with automated attendance logging',
    ],
    tools: ['Python', 'Flask', 'OpenCV', 'face_recognition', 'MySQL', 'HTML/CSS/JS'],
    video: '/videos/face-attendance-demo.mp4',
  },
  {
    id: 'utem-night-market',
    title: 'UTeMNightMarket',
    category: 'Web',
    year: '2025',
    role: 'Developer · Coursework',
    duration: 'Workshop 1 Project',
    device: 'laptop',
    colors: ['#8b1515', '#241410'],
    image: utemNightMarketImg,
    summary: 'A web ordering platform for UTeM’s night market, connecting customers, stall operators and delivery riders.',
    description:
      'Customers can browse stalls and menus, place orders and track deliveries. Merchants manage menu items and incoming orders, riders handle deliveries, and admins oversee users and orders.',
    highlights: [
      'Stall directory, menus, cart and order tracking for customers',
      'Merchant tools for menu management and order processing',
      'Delivery workflows for riders and order oversight for admins',
    ],
    tools: ['HTML & CSS', 'JavaScript', 'PHP', 'MySQL'],
    video: '/videos/utem-night-market-demo.mp4',
  },
  {
    id: 'divas-car-rental',
    title: 'Diva’s Car Rental',
    category: 'Desktop',
    role: 'Developer · Diploma Coursework',
    duration: 'Event-Driven Programming Project',
    device: 'laptop',
    colors: ['#81421d', '#201411'],
    image: divasCarRentalImg,
    summary: 'A C# desktop application for car rentals, built for my Diploma Event-Driven Programming subject.',
    description: 'The main form brings the rental and personal information sections together. The project demonstrates how a desktop application responds to user actions such as selecting a section or logging out.',
    highlights: [
      'Dedicated rental and personal information sections',
      'Desktop navigation and logout driven by user events',
    ],
    tools: ['C#', 'Windows Forms'],
    video: '/videos/divas-car-rental-demo.mp4',
  },
  {
    id: 'eventhub',
    draft: true,
    title: 'UTeM Event Hub Redesign',
    category: 'UI/UX',
    year: '2024',
    role: 'UX researcher & designer',
    duration: '6 weeks',
    device: 'laptop',
    colors: ['#f4ebdd', '#8a6b5a'],
    summary: 'A redesign concept that makes campus events easier to discover and join.',
    description:
      'Started with a survey of 60 students and a heuristic evaluation of the existing site. Produced personas, a new information architecture and a high-fidelity prototype.',
    highlights: ['Survey with 60 respondents', 'Card sorting for new navigation', 'Clickable Figma prototype'],
    tools: ['Figma', 'User Research', 'Prototyping'],
    video: DUMMY_VIDEO,
  },
  {
    id: 'kedai-pos',
    draft: true,
    title: 'Kedai Runcit POS',
    category: 'Freelance',
    year: '2024',
    role: 'Freelance developer',
    duration: '4 weeks',
    device: 'laptop',
    colors: ['#c81d6e', '#3d0620'],
    summary: 'A simple point-of-sale system built for a family-run grocery shop.',
    description:
      'Built for a non-technical owner, so the interface uses large buttons, clear labels and Malay-language support. Includes stock alerts and daily sales reports.',
    highlights: ['Bilingual interface (Malay / English)', 'Low-stock alerts', 'Daily sales summary'],
    tools: ['Java', 'JavaFX', 'SQLite'],
    video: DUMMY_VIDEO,
  },
  {
    id: 'healthmate',
    draft: true,
    title: 'HealthMate Tracker',
    category: 'Mobile',
    year: '2024',
    role: 'Android developer',
    duration: '6 weeks',
    device: 'phone',
    colors: ['#3cc68a', '#0b3a26'],
    summary: 'A habit and water-intake tracker with gentle, non-intrusive reminders.',
    description:
      'Focused on calm notifications and quick logging from the home screen widget. Applied Material 3 guidelines for consistency.',
    highlights: ['Home-screen widget logging', 'Weekly progress charts', 'Material 3 design'],
    tools: ['Kotlin', 'Room', 'Material 3'],
    video: DUMMY_VIDEO,
  },
  {
    id: 'portfolio',
    draft: true,
    title: 'This Portfolio',
    category: 'Web',
    year: '2026',
    role: 'Designer & developer',
    duration: 'Ongoing',
    device: 'laptop',
    colors: ['#e3170a', '#170a09'],
    summary: 'The website you are looking at — an HCI course project with smooth, purposeful motion.',
    description:
      'Designed around HCI principles: consistent components, clear navigation, feedback for every action and respect for reduced-motion preferences.',
    highlights: ['Smooth scrolling with Lenis', 'Scroll-driven GSAP animations', 'Keyboard shortcuts & accessibility'],
    tools: ['React', 'GSAP', 'Lenis'],
    video: DUMMY_VIDEO,
  },
]

export const works = workEntries.filter((work) => !work.draft)
export const workCategories = [
  'All',
  ...['Web', 'Desktop', 'Computer Vision', 'Mobile', 'UI/UX', 'Freelance']
    .filter((category) => works.some((work) => work.category === category)),
]

export const tags = [
  'Computer Vision', 'UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Web Development',
  'Database Management', 'Usability Testing', 'Design Systems', 'Problem Solving', 'Accessibility', 'Teamwork',
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: [
      { name: 'Java', icon: 'java', level: 85 },
      { name: 'C++', icon: 'cplusplus', level: 75 },
      { name: 'C#', icon: 'csharp', level: 75 },
      { name: 'JavaScript', icon: 'javascript', level: 80 },
      { name: 'Python', icon: 'python', level: 70 },
      { name: 'SQL', icon: 'sql', level: 75 },
      { name: 'PHP', icon: 'php', level: 60 },
    ],
  },
  {
    title: 'Web Development',
    icon: 'layers',
    items: [
      { name: 'HTML & CSS', icon: 'html-css', level: 90 },
      { name: 'React', icon: 'react', level: 80 },
      { name: 'Node.js', icon: 'nodejs', level: 65 },
      { name: 'Laravel', icon: 'laravel', level: 75 },
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: [
      { name: 'MySQL', icon: 'mysql', level: 75 },
      { name: 'MariaDB', icon: 'mariadb', level: 75 },
      { name: 'PostgreSQL', icon: 'postgresql', level: 75 },
      { name: 'Microsoft SQL Server', icon: 'sqlserver', level: 75 },
    ],
  },
  {
    title: 'Design & Tools',
    icon: 'pen',
    items: [
      { name: 'Figma', icon: 'figma', level: 85 },
      { name: 'Git & GitHub', icon: 'git-github', level: 75 },
      { name: 'Adobe Photoshop', icon: 'photoshop', level: 60 },
      { name: 'Adobe Illustrator', icon: 'illustrator', level: 55 },
      { name: 'Canva', icon: 'canva', level: 90 },
      { name: 'DBeaver', icon: 'dbeaver', level: 75 },
      { name: 'Visual Studio Code', icon: 'vscode', level: 75 },
    ],
  },
]

export const qualities = [
  { icon: 'bulb', title: 'Problem solver', text: 'I break big problems into small, testable steps and enjoy finding the simplest fix.' },
  { icon: 'users', title: 'Team player', text: 'Comfortable leading or supporting — I keep teammates in the loop and share credit.' },
  { icon: 'book', title: 'Fast learner', text: 'Picked up React, Laravel and Figma through self-study and real projects.' },
  { icon: 'target', title: 'Detail-oriented', text: 'Spacing, wording and edge cases matter — small details shape the whole experience.' },
  { icon: 'message', title: 'Clear communicator', text: 'I explain technical ideas in plain language to lecturers, clients and teammates.' },
  { icon: 'clock', title: 'Time management', text: 'Balanced coursework, freelance work and club duties without missing deadlines.' },
]

export const testimonials = [
  {
    quote: 'Hazim is one of the most thoughtful students in my HCI class. His prototypes always start from real user needs.',
    name: 'Dr. Example Lecturer',
    role: 'Senior Lecturer, UTeM',
  },
  {
    quote: 'Hazim is reliable, calm under pressure and great at turning messy ideas into a clean interface. A joy to work with.',
    name: 'Teammate Name',
    role: 'Hackathon teammate',
  },
  {
    quote: 'The POS system Hazim built is so easy to use that my parents learned it in one afternoon. Highly recommended.',
    name: 'Client Name',
    role: 'Freelance client, Kedai Runcit',
  },
]
