import { assetPath } from '../utils/assetPath';

export const projectsData = [
  {
    id: "attendance-tracker",
    name: "AttendWise — College Attendance Tracker",
    published: true,
    featured: true,
    screenshots: [
      { title: "Attendance Dashboard & Streak", url: assetPath("/assets/images/project-attendance-tracker.jpg") },
      { title: "Daily Attendance Register & Actions", url: assetPath("/assets/images/attendance-register.jpg") },
      { title: "User Profile & Settings (Suklal Gorai)", url: assetPath("/assets/images/attendance-profile.jpg") },
      { title: "Sticky Notes Module", url: assetPath("/assets/images/attendance-notes.jpg") }
    ],
    category: "app",
    projectType: "Published Android app",
    version: "3.0.0",
    description: "An offline-first Android app built with Flutter for college students to track Subject-wise and Day-wise attendance. Includes a smart 75% safe-bunk calculator, holiday tracking, PDF reports, and optional Firebase cloud sync.",
    highlights: [
      "Dual tracking modes: Subject-wise timetable & Day-wise attendance",
      "Smart 75% target predictor & safe-bunk calculator",
      "Offline-first local storage with optional Firebase cloud sync",
      "Personal & global holiday tracking with PDF attendance reports"
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Hive", "Android"],
    githubUrl: "https://github.com/suklalgorai-creator/attendwise-releases",
    downloadUrl: "https://github.com/suklalgorai-creator/attendwise-releases/releases/latest/download/AttendWise-v3.0.0.apk",
    apkSize: "69.5 MB",
    changelog: [
      { version: "3.0.0", date: "Dec 2026", changes: ["Native Flutter Android release with offline-first storage", "Day-wise & Subject-wise tracking modes", "Holiday tracking, PDF reports, and CI release pipeline"] },
      { version: "2.1.1", date: "Oct 2026", changes: ["Legacy web optimizations and notification fixes"] },
      { version: "1.0.0", date: "Aug 2026", changes: ["Initial release with subject-wise attendance tracking"] }
    ]
  },
  {
    id: "reelcount",
    name: "ReelCount",
    published: true,
    featured: true,
    screenshots: [
      { title: "ReelCount Habit Tracker & Usage Trends", url: assetPath("/assets/images/project-reelcount.jpg") }
    ],
    category: "app",
    projectType: "Personal app",
    version: "1.0.0",
    description: "Break the short-form scroll addiction. ReelCount automatically counts and visualizes your daily Instagram Reels consumption with daily limits, trend graphs, and gentle mindfulness nudges.",
    highlights: [
      "Real-time daily Reels counter with low battery footprint",
      "Visual 7-day scroll trend graphs & session breakdowns",
      "Configurable daily threshold alerts to stop doomscrolling",
      "Privacy-first local storage—data never leaves your phone"
    ],
    techStack: ["Kotlin", "Android SDK", "Local DB", "Gradle"],
    githubUrl: null,
    downloadUrl: null,
    apkSize: null,
    changelog: [
      { version: "1.0.0", date: "Aug 2026", changes: ["Automatic daily Reels counter", "Usage visualization graphs", "Daily & weekly reports", "Smart notification reminders"] }
    ]
  },
  {
    id: "scientific-calculator",
    name: "Scientific Calculator",
    published: true,
    featured: true,
    screenshots: [
      { title: "Scientific Calculator UI & Calculation History", url: assetPath("/assets/images/project-studyflow.jpg") }
    ],
    category: "app",
    projectType: "Personal app",
    version: "1.0.0",
    description: "A cross-platform scientific calculator crafted with Flutter and Dart. Features expression parsing, trigonometric & logarithmic functions, persistent calculation tape history, and adaptive dark/light themes.",
    highlights: [
      "Full trigonometric, logarithmic, factorial & power operations",
      "Slide-out calculation history tape with 1-tap reuse",
      "60fps tactile button animations built in Flutter",
      "Structured PRD architecture & clean state separation"
    ],
    techStack: ["Flutter", "Dart", "Material 3"],
    githubUrl: null,
    downloadUrl: null,
    apkSize: null,
    changelog: [
      { version: "1.0.0", date: "Oct 2026", changes: ["Basic & scientific expression parser", "Persistent calculation history", "Responsive portrait layout", "Dark & light theme support"] }
    ]
  },
  {
    id: "codecraft-digital",
    name: "CodeCraft Digital",
    published: false,
    featured: false,
    screenshots: [
      { title: "CodeCraft Digital Studio Platform", url: assetPath("/assets/images/developer-workspace.jpg") }
    ],
    category: "client",
    projectType: "Studio showcase",
    version: null,
    description: "The web development portal for CodeCraft Digital — presenting modern website solutions, design concepts, and digital templates tailored for regional businesses.",
    highlights: [
      "Tiered transparent service packages for regional businesses",
      "Interactive showcase of web templates across diverse industries",
      "Fast lead inquiry and consultation capture workflow",
      "Mobile-first performance tuned for regional networks"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "SEO"],
    githubUrl: "https://github.com/suklalgorai-creator",
    downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "sahyog-jharkhand",
    name: "Sahyog Jharkhand NGO",
    published: true,
    featured: false,
    screenshots: [
      { title: "Sahyog Jharkhand NGO Community Platform", url: assetPath("/assets/images/project-sahyog-jharkhand.jpg") }
    ],
    category: "client",
    projectType: "Concept prototype",
    version: null,
    description: "A web platform design concept and prototype created for a regional social initiative, demonstrating community drives, volunteer onboarding, and impact reporting.",
    highlights: [
      "Server-side SEO structure with Next.js App architecture",
      "Community initiative showcase & volunteer registration concept",
      "Accessible bilingual-friendly typography and fast load times",
      "Clean component architecture with strict ESLint rules"
    ],
    techStack: ["Next.js", "React", "CSS Modules", "SEO"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "resort-website",
    name: "Aranyak Resort & Nature Retreat",
    published: true,
    featured: false,
    screenshots: [
      { title: "Aranyak Resort — Hero & Booking", url: assetPath("/assets/images/project-resort.jpg") },
      { title: "Deluxe Rooms & Luxury Suites Showcase", url: assetPath("/assets/images/resort-rooms.jpg") },
      { title: "Resort Villas & Landscape Grounds", url: assetPath("/assets/images/resort-amenities.jpg") },
      { title: "Explore Neighbourhood & Sightseeing", url: assetPath("/assets/images/resort-neighbourhood.jpg") }
    ],
    category: "client",
    projectType: "Concept prototype",
    version: null,
    description: "A hospitality website concept and design prototype featuring luxury room showcases, tariff comparisons, an interactive photo gallery, and reservation inquiry flows.",
    highlights: [
      "Room suite cards with amenity badges & seasonal pricing",
      "Immersive visual gallery with lightbox viewing",
      "Direct booking inquiry integration for hospitality conversion",
      "Responsive layout across mobile, tablet, and desktop"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "wedding-photography",
    name: "Wedding & Photography Studio",
    published: true,
    featured: false,
    screenshots: [
      { title: "Wedding Photography Showcase", url: assetPath("/assets/images/project-wedding.jpg") }
    ],
    category: "client",
    projectType: "Concept prototype",
    version: null,
    description: "A visual portfolio website concept for a wedding photography and cinematography studio, showcasing story galleries, service tiers, and consultation request flows.",
    highlights: [
      "Masonry-style high-resolution wedding story galleries",
      "Pre-wedding, candid & cinematic video package tiers",
      "Date availability checker & booking request form",
      "Smooth scroll-reveal animations that frame each photo"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "food-ordering",
    name: "Restaurant & Food Ordering",
    published: false,
    featured: false,
    screenshots: [
      { title: "Food Ordering & Digital Menu Prototype", url: assetPath("/assets/images/project-resort.jpg") }
    ],
    category: "client",
    projectType: "Concept prototype",
    version: null,
    description: "A mobile-first restaurant and food ordering web concept featuring dynamic category menus, quick cart summary, and direct order messaging.",
    highlights: [
      "Instant category filtering (Starters, Mains, Beverages)",
      "Interactive item customization & live bill calculation",
      "Thumb-friendly mobile UI designed for rapid ordering",
      "Direct ordering message workflow for local food businesses"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "parlour-saloon",
    name: "Parlour & Salon Studio",
    published: true,
    featured: false,
    screenshots: [
      { title: "Parlour & Salon Studio Digital Service Menu", url: assetPath("/assets/images/project-parlour-saloon.jpg") }
    ],
    category: "client",
    projectType: "Concept prototype",
    version: null,
    description: "A beauty parlour and salon website concept featuring transparent service menus, bridal makeover packages, and appointment request forms.",
    highlights: [
      "Categorized service menu with clear pricing tables",
      "Bridal & festive combo package highlights",
      "Before/after transformation showcase & client reviews",
      "Quick appointment scheduling form"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  },
  {
    id: "friend-teasing",
    name: "Friend Teasing Micro-Site",
    published: false,
    featured: false,
    screenshots: [
      { title: "Friend Teasing Interactive Prank Interface", url: assetPath("/assets/images/project-friend-teasing.jpg") }
    ],
    category: "fun",
    projectType: "Experiment",
    version: null,
    description: "A playful interactive web experience built to prank and tease friends with dodging buttons, personalized roast messages, and celebratory confetti.",
    highlights: [
      "Dodging 'No' button physics that responds to cursor/touch",
      "Custom URL query support for personalized friend names",
      "Playful sound-free CSS keyframe animations",
      "Easy sharing for playful friend-to-friend interactions"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: null, downloadUrl: null, apkSize: null, changelog: null
  }
];
