export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'game' | 'app';
  badge: string;
  year: string;
  description: string;
  highlights: string[];
  image: string;
  screenshots?: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  youtubeId?: string;
  embedUrl?: string;
  featured?: boolean;
}

export interface GameplayVideo {
  id: string;
  title: string;
  status: string;
  description: string;
  youtubeId?: string;
  embedUrl?: string;
  thumbnail?: string;
  externalUrl?: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  rarity: 'LEGENDARY' | 'FINALIST' | 'NATIONAL PRESS' | 'HONOURS' | 'FILM AWARD' | 'SHIPPED' | 'IMPACT';
  xp: string;
  description: string;
  image?: string;
  secondaryImage?: string;
  link?: string;
  linkLabel?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'gamefest' | 'game-art' | 'press';
  categoryLabel: string;
  caption: string;
  image: string;
  externalUrl?: string;
}

export interface GameFestPhoto {
  src: string;
  title: string;
  caption: string;
  tag: string;
  objectPosition?: string;
}

export const GAMEFEST_PHOTOS: GameFestPhoto[] = [
  {
    src: './assets/gamefest/gamefest-award.jpg',
    title: 'GAME FEST 2026 — 2nd Place Award Ceremony',
    caption:
      'Receiving the 2nd Place award in the University Category at the SLIIT Kandy UNI Inter-University Game Development Competition (24 July 2026).',
    tag: 'AWARD STAGE',
    objectPosition: 'object-center',
  },
  {
    src: './assets/gamefest/gamefest-certificate.jpg',
    title: 'Official Certificate of Achievement — 2nd Place',
    caption:
      'Presented to Tharindu Hiran Samaranayake for securing 2nd Place in the University Category at GAME FEST 2026, organized by the Department of Computing, SLIIT Kandy UNI.',
    tag: 'CERTIFICATE',
    objectPosition: 'object-center',
  },
  {
    src: './assets/gamefest/gamefest-team.jpg',
    title: 'Team Orzio — GAME FEST 2026 Finalists',
    caption:
      'Representing SLIIT City UNI together at GAME FEST 2026 after building a competitive Unity game under strict competition deadlines.',
    tag: 'TEAM ORZIO',
    objectPosition: 'object-top',
  },
  {
    src: './assets/gamefest/gamefest-solo.jpg',
    title: 'Tharindu Hiran at GAME FEST 2026',
    caption:
      'Captured at SLIIT Kandy UNI during GAME FEST 2026 — Inter-University Game Development Competition.',
    tag: 'EVENT MOMENT',
    objectPosition: 'object-top',
  },
];

export const GAMORA_PHOTOS: GameFestPhoto[] = [
  {
    src: './assets/gamora/gamora-certificate.jpg',
    title: 'GAMORA 2026 — Top 6 Finalist Certificate of Achievement',
    caption:
      'Certificate of Achievement awarded to Tharindu Samaranayake of Team Orzio as a Top 6 Finalist out of 50+ teams at GAMORA 2026 — Game Buildathon (SESA & IEEE Student Branch, University of Kelaniya).',
    tag: 'TOP 6 CERTIFICATE',
    objectPosition: 'object-center',
  },
  {
    src: './assets/gamora/gamora-stage.jpg',
    title: 'GAMORA 2026 — Imagine • Build • Unleash',
    caption:
      'Main auditorium welcome stage at GAMORA 2026 Game Buildathon, organized by SESA and the IEEE Student Branch of the University of Kelaniya.',
    tag: 'GAMORA STAGE',
    objectPosition: 'object-center',
  },
  {
    src: './assets/gamora/gamora-table.jpg',
    title: 'Team Orzio — Finalist Buildathon Station',
    caption:
      'Team Orzio (SLIIT City University) locked in at the finalist table building and demoing during GAMORA 2026.',
    tag: 'BUILDATHON TABLE',
    objectPosition: 'object-top',
  },
  {
    src: './assets/gamora/gamora-team.jpg',
    title: 'Team Orzio — Top 6 Finalists at University of Kelaniya',
    caption:
      'Team Orzio squad representing SLIIT City University after placing in the Top 6 Finalists from 50+ competing teams at GAMORA 2026.',
    tag: 'TEAM ORZIO',
    objectPosition: 'object-top',
  },
];

import type { TechIconKey } from '../components/TechIcons';

export interface SkillItem {
  name: string;
  detail: string;
  icon: TechIconKey;
}

export interface SkillGroup {
  id: string;
  title: string;
  tag: string;
  skills: SkillItem[];
}

export const PROFILE = {
  fullName: 'Tharindu Hiran Samaranayake',
  shortName: 'Tharindu Hiran',
  handle: 'HIRAN // 3D',
  role: 'Game Developer & 3D Interactive Creator',
  subRole: 'BSc (Hons) Computer Science (Second Class Upper) — SLIIT City UNI',
  degreeHonours: 'Second Class Upper Division',
  location: 'Colombo / Mawanella, Sri Lanka',
  email: 'tharindu2003hs@gmail.com',
  phone: '+94 76 949 2281',
  cvUrl: './assets/Tharindu_CV.pdf',
  portraitCutout: './assets/hiran-portrait.png',
  socials: {
    github: 'https://github.com/hiranhs',
    linkedin: 'https://www.linkedin.com/in/tharinduhiran/',
    itch: 'https://tharindu-hiran.itch.io/',
  },
  emailjs: {
    publicKey: 'VEFVGP_l0Wl9s5mbg',
    serviceId: 'service_1yki0ch',
    templateId: 'template_iq10u1h',
  },
  heroStats: [
    { value: '2ND UPPER', label: 'BSc (Hons) Computer Science' },
    { value: 'UNITY', label: '2D / 3D & C# Systems' },
    { value: '09+ BUILDS', label: 'Shipped Games & Apps' },
  ],
  bioParagraphs: [
    "I'm a Computer Science graduate from SLIIT City UNI with Second Class Upper honours (2024–2026), passionate about game development and interactive design. I craft engaging gameplay mechanics using Unity and Unreal Engine with C# and C++.",
    'From first-person 3D horror-mystery games featuring C# Raycasting, Firebase auth, and API-based dynamic puzzles to 3D action combat with enemy AI and stylized 2D adventures, I combine technical problem-solving with visual storytelling.',
    'I also design intuitive game interfaces and wireframes in Figma, explore character design & animation pipelines, and build full-stack Android & web applications.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'gamedev',
    title: 'Game Dev & 3D Worlds',
    tag: 'CORE ENGINE',
    skills: [
      {
        name: 'Unity Engine (2D & 3D)',
        detail: 'C# gameplay scripts, WebGL & 3D lighting',
        icon: 'unity',
      },
      {
        name: 'Unreal Engine & C++',
        detail: 'Real-time 3D mechanics & core systems',
        icon: 'unreal',
      },
      {
        name: 'Enemy AI & Raycasting',
        detail: 'First-person interaction & combat logic',
        icon: 'ai',
      },
      {
        name: 'Character & Animation Pipelines',
        detail: 'Rigging, locomotion & state machines',
        icon: 'animation',
      },
    ],
  },
  {
    id: 'mobile-web',
    title: 'Mobile & Full-Stack Dev',
    tag: 'APPLICATIONS',
    skills: [
      {
        name: 'Kotlin & Android Studio',
        detail: 'Native Android & hybrid WSA apps',
        icon: 'kotlin',
      },
      {
        name: 'HTML / CSS / JavaScript',
        detail: 'Interactive responsive web interfaces',
        icon: 'web',
      },
      {
        name: 'Java & PHP / MySQL',
        detail: 'Server-side logic & relational storage',
        icon: 'php',
      },
      {
        name: 'REST APIs & JSON',
        detail: 'Dynamic game puzzles & live data sync',
        icon: 'api',
      },
    ],
  },
  {
    id: 'backend-cloud',
    title: 'Cloud & Data Systems',
    tag: 'INFRASTRUCTURE',
    skills: [
      {
        name: 'Firebase Auth & Realtime DB',
        detail: 'Player accounts, cloud saves & sync',
        icon: 'firebase',
      },
      {
        name: 'Room Database & SQL',
        detail: 'Structured offline-first data storage',
        icon: 'database',
      },
      {
        name: 'Google Maps API & ML Kit',
        detail: 'Live location pinning & smart features',
        icon: 'maps',
      },
      {
        name: 'System Architecture & QA',
        detail: 'Scalable modules & gameplay testing',
        icon: 'architecture',
      },
    ],
  },
  {
    id: 'design-media',
    title: 'UI/UX & Game Interface',
    tag: 'UI / UX',
    skills: [
      {
        name: 'Figma & Adobe XD',
        detail: 'High-fidelity prototypes & UI kits',
        icon: 'figma',
      },
      {
        name: 'Game HUD & Menu Systems',
        detail: 'Diegetic HUDs, pause & inventory UI',
        icon: 'hud',
      },
      {
        name: 'Wireframing & User Flows',
        detail: 'Player onboarding & mobile navigation',
        icon: 'wireframe',
      },
      {
        name: 'Interactive Visual Direction',
        detail: 'Atmospheric color, motion & polish',
        icon: 'visual',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hide-in-the-treehouse',
    title: 'Hide In The Treehouse',
    subtitle: 'Unity 3D Stylized Story Horror • Voiced Cutscenes',
    category: 'game',
    badge: '3D STORY HORROR • PLAYABLE',
    year: '2026',
    featured: true,
    description:
      'A full first-person stylized 3D horror story with voiced cutscenes (30–40 min playthrough). Play as Noah gathering supplies from your woodland treehouse before sneaking into a 3-story haunted mansion and underground dungeon at 10:00 PM to rescue your five friends.',
    highlights: [
      'Complete 30–40 min voiced horror narrative with skippable cutscenes, stealth, puzzles, cage escapes & intense chases',
      'Explorable woodland village featuring a backyard treehouse, jungle witch hut, 3-story haunted mansion & underground dungeon',
      'Built-in live minimap, full map overlay, flashlight, toy-throw distraction & wall-smash interactions, plus graphics/audio settings',
      'Available to play now on itch.io',
    ],
    image: './assets/projects/treehouse-cover.jpg',
    screenshots: [
      './assets/projects/treehouse-village.jpg',
      './assets/projects/treehouse-mansion.jpg',
      './assets/projects/treehouse-clues.jpg',
      './assets/projects/treehouse-escape.jpg',
    ],
    tech: ['Unity 3D', 'C#', 'Voiced Cutscenes', 'Stealth AI', 'Minimap UI'],
    liveUrl: 'https://tharindu-hiran.itch.io/hide-in-the-treehouse',
    liveLabel: 'Play on itch.io',
  },
  {
    id: 'kaluwaragama',
    title: 'Kaluwaragama (කළුවරගම)',
    subtitle: 'Unity 6 (URP) 3D Survival Horror • Solo 48h Game Jam',
    category: 'game',
    badge: '48H GAME JAM • PLAYABLE',
    year: '2026',
    featured: true,
    description:
      'Built solo in 48 hours for the Play Expo Game Jam ("Time is Running Out"). Explore a haunted, moonlit Sri Lankan village to uncover 5 cursed relics before 00:00 as progressive darkness and thick fog swallow the night while NavMesh Demons hunt you.',
    highlights: [
      'Unity 6 (URP) & C# custom First-Person Controller (New Input System) with 3D underwater pond swimming & auto-detecting mobile touch controls',
      'NavMesh-driven patrolling & chasing Demons with 3D spatial footsteps and audio cues',
      'Progressive darkness & fog tied directly to the countdown timer, real-time 3D cutscenes, interactive clues & 3 difficulty modes',
      'Deployed for both instant WebGL browser play and full-resolution Windows PC download on itch.io',
    ],
    image: './assets/projects/kaluwaragama-cover.jpg',
    screenshots: [
      './assets/projects/kaluwaragama-village.jpg',
      './assets/projects/kaluwaragama-underwater.jpg',
      './assets/projects/kaluwaragama-mask.jpg',
      './assets/projects/kaluwaragama-shrine.jpg',
    ],
    tech: ['Unity 6 (URP)', 'C#', 'NavMesh AI', 'WebGL', '3D Horror'],
    liveUrl: 'https://tharindu-hiran.itch.io/kaluwaragama',
    liveLabel: 'Play on itch.io',
    youtubeId: 'sieErdQTjO0',
  },
  {
    id: 'cursed-island',
    title: 'Cursed Island',
    subtitle: 'Unity 3D Horror • GAMORA 2026 Top 6 Finalist',
    category: 'game',
    badge: 'GAMORA 2026 • TOP 6',
    year: '2026',
    featured: true,
    description:
      'Built in 10 days for the GAMORA 2026 Game Buildathon (SESA & IEEE Student Branch, University of Kelaniya), leading Team Orzio (SLIIT City University) into the Top 6 Finalists out of 50+ competing teams.',
    highlights: [
      'Led Team Orzio (SLIIT City University) to Top 6 Finalist out of 50+ university teams at GAMORA 2026',
      'Full 3D survival-horror experience engineered from concept to playable showcase in 10 days with Unity & C#',
      'Team Orzio: Tharindu Samaranayake (Lead), Mahima Paseda Kusumsiri, Sanchana Dimalsha Perera & Abhilash Thilakshana',
    ],
    image: './assets/projects/cursed-island.jpg',
    tech: ['Unity 3D', 'C#', '3D Horror', 'Team Lead', 'Game Buildathon'],
    liveUrl: 'https://lnkd.in/p/g6RiHasb',
    liveLabel: 'Watch Gameplay',
    embedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7539975532025696257?compact=1',
  },
  {
    id: 'escape-room',
    title: 'Escape Room: The Code Murders',
    subtitle: 'Unity 3D Atmospheric Horror Mystery',
    category: 'game',
    badge: '3D HORROR MYSTERY',
    year: '2025',
    featured: true,
    description:
      'An immersive first-person 3D horror mystery built in Unity, placing players inside a locked industrial room governed by a master terminal. Features data-driven puzzles, secure Firebase account management, and REST API/JSON-powered game logic.',
    highlights: [
      'First-person movement & object interaction built with C# Raycasting system',
      'Secure player authentication & API-based dynamic puzzle system via Firebase + JSON',
      'Final-year completed campus showcase with full gameplay walkthrough',
    ],
    image: './assets/projects/escape-room.png',
    tech: ['Unity 3D', 'C#', 'Firebase', 'REST API', 'JSON'],
    githubUrl: 'https://github.com/hiranhs/Escape-Room',
    liveUrl: 'https://tharindu-hiran.itch.io/',
    liveLabel: 'Play on itch.io',
    youtubeId: 'XsyQT6vAZAE',
  },
  {
    id: 'road-to-heaven',
    title: 'Road to Heaven',
    subtitle: 'Stylized 2D Pixel Art Adventure',
    category: 'game',
    badge: 'PLAYABLE DEMO',
    year: '2025',
    featured: true,
    description:
      'A stylized 2D pixel-art adventure game built with Unity and C#. Journey across glowing caverns and crystal-lit paths featuring responsive character controllers, atmospheric particle effects, and interactive obstacles.',
    highlights: [
      'Playable directly in the browser via Unity Play WebGL build',
      'Custom 2D glowing environments, smooth physics & responsive platforming',
      'Clean C# state machine for player movement, hazards, and level transitions',
    ],
    image: './assets/projects/road-to-heaven.jpg',
    tech: ['Unity 2D', 'C#', 'Pixel Art', 'WebGL', 'Game Design'],
    githubUrl: 'https://github.com/hiranhs/Road-to-Heaven',
    liveUrl:
      'https://play.unity.com/en/games/569bebe9-b094-48d1-bcec-c1f79f497379/final-2d-game-road-to-heaven',
    liveLabel: 'Play Live on Unity',
  },
  {
    id: 'drakoz-3d-horror',
    title: 'Drakoz — 3D Action Horror',
    subtitle: 'High-Fidelity 3D Action Combat Prototype',
    category: 'game',
    badge: 'IN DEVELOPMENT',
    year: '2026',
    featured: true,
    description:
      'A chilling 3D action-horror experience combining realistic 3D environments, lifelike character models, custom dark HUD interfaces, and fluid melee fighting and locomotion animations.',
    highlights: [
      'Dynamic C# combat system paired with responsive enemy AI behavior',
      'Integrated character animations, realistic 3D models & interactive environments',
      'Active development build with live YouTube gameplay preview',
    ],
    image: './assets/projects/3d-action-horror.jpg',
    tech: ['Unity 3D', 'C#', 'Enemy AI', 'Animations', 'Combat UI'],
    youtubeId: '50y68Ym-fdo',
  },
  {
    id: 'school-dbms',
    title: 'School DBMS Mobile App',
    subtitle: 'Delta Gemunupura College Management System',
    category: 'app',
    badge: 'NATIONAL PRESS',
    year: '2025',
    description:
      'Hybrid Android/WSA application crafted for Delta Gemunupura College (Pussellawa, Sri Lanka), streamlining student records, attendance tracking, timetables, and exams — cutting manual workload by 40%.',
    highlights: [
      'Formally handed over to the Zonal Director of Education & School Principal',
      'Published in national newspapers: The Sunday Times & Sunday Observer',
      'Built with Kotlin, Android Studio, Firebase, and Figma UI/UX',
    ],
    image: './assets/projects/school-dbms.jpg',
    tech: ['Kotlin', 'Android Studio', 'Firebase', 'Figma', 'WSA'],
    githubUrl: 'https://github.com/hiranhs/Delta-Gemunupura-College-School-DBMS',
  },
  {
    id: 'lostlk',
    title: 'LostLK',
    subtitle: 'Real-Time Lost & Found Map Hub',
    category: 'app',
    badge: 'ANDROID + MAPS',
    year: '2024',
    description:
      'Campus and neighborhood lost & found mobile hub across Sri Lanka featuring live Google Maps pinning, secure Firebase authentication, local Room caching, and ML Kit smart assistance.',
    highlights: [
      'Real-time location reporting and discovery via Google Maps API',
      'Offline-ready persistence with Room Database + Firebase Auth',
      'Intuitive user flows designed end-to-end in Figma',
    ],
    image: './assets/projects/lostlk.jpg',
    tech: ['Kotlin', 'Firebase', 'Google Maps', 'ML Kit', 'Room DB'],
    githubUrl: 'https://github.com/hiranhs/LostLK-Mobile-Application',
  },
  {
    id: 'fenshi-clothing',
    title: 'Fenshi Clothing',
    subtitle: 'Responsive E-Commerce Web Platform',
    category: 'app',
    badge: 'FULL-STACK WEB',
    year: '2024',
    description:
      'Modern responsive fashion e-commerce platform enabling seamless product browsing, detailed views, and shopping cart management powered by a custom PHP & MySQL backend.',
    highlights: [
      'Custom responsive storefront crafted with semantic HTML, CSS & JS',
      'Dynamic catalog, cart flow, and order management on PHP + MySQL',
      'Clean luxury-inspired typography and product presentation',
    ],
    image: './assets/projects/fenshi-clothing.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    githubUrl: 'https://github.com/hiranhs/Fenshi-Clothing-E-Commerce-Website',
  },
];

export const GAMEPLAY_VIDEOS: GameplayVideo[] = [
  {
    id: 'kaluwaragama-trailer',
    title: 'Kaluwaragama (කළුවරගම) — Official Trailer',
    status: 'PLAYABLE • 48H JAM',
    description:
      'Solo 48-hour Play Expo Game Jam 3D survival horror built in Unity 6 (URP). Uncover 5 cursed relics across a haunted Sri Lankan village before time runs out.',
    youtubeId: 'sieErdQTjO0',
    tags: ['Unity 6 URP', 'Survival Horror', 'WebGL & PC'],
  },
  {
    id: 'cursed-island-gameplay',
    title: 'Cursed Island — Full Gameplay (GAMORA 2026)',
    status: 'TOP 6 FINALIST',
    description:
      'Full gameplay of Cursed Island built in 10 days for GAMORA 2026 Game Buildathon, leading Team Orzio (SLIIT City University) into the Top 6 out of 50+ teams.',
    embedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7539975532025696257?compact=1',
    thumbnail: './assets/projects/cursed-island.jpg',
    externalUrl: 'https://lnkd.in/p/g6RiHasb',
    tags: ['Unity 3D', 'GAMORA 2026', 'Team Orzio'],
  },
  {
    id: 'escape-room-walkthrough',
    title: 'Escape Room — Full Walkthrough',
    status: 'COMPLETED BUILD',
    description:
      'Final-year Unity 3D horror mystery campus project showcasing atmospheric room exploration, terminal decryption, and puzzle progression.',
    youtubeId: 'XsyQT6vAZAE',
    tags: ['Unity 3D', 'Horror Mystery', 'Firebase + REST'],
  },
  {
    id: 'drakoz-preview',
    title: 'Drakoz — Gameplay Preview',
    status: 'WORK IN PROGRESS',
    description:
      'Early 3D action-horror gameplay preview featuring fluid combat animations, custom character controllers, and dark atmospheric environments.',
    youtubeId: '50y68Ym-fdo',
    tags: ['Unity 3D', 'Action Horror', 'Animations'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'national-press',
    title: 'Featured in Sunday Times & Sunday Observer',
    issuer: 'Sri Lanka National Newspapers',
    date: 'November 2025',
    rarity: 'NATIONAL PRESS',
    xp: '+2500 XP',
    description:
      'Earned national media recognition in both The Sunday Times (Education Times) and Sunday Observer for building and formally handing over the Delta Gemunupura College School Management System as part of Team Nurox at SLIIT City UNI.',
    image: './assets/press/sunday-times.jpg',
    secondaryImage: './assets/press/sunday-observer.jpg',
  },
  {
    id: 'blessed-rat-film',
    title: '"Blessed Rat" — 2× Award-Winning Short Film',
    issuer: 'University of Ruhuna (2nd Place) & University of Peradeniya (3rd Place) // Wanderlust Pictures',
    date: '2026',
    rarity: 'FILM AWARD',
    xp: '+4000 XP',
    description:
      'What began in 2024 with zero budget and big ambitions grew into a double award-winning short film by Wanderlust Pictures — taking 2nd Place (Best Short Film) at Frame by Frame 1.0 (Rotaract Club of University of Ruhuna) and 3rd Place (Open Category) at the Student Literature Festival 2026 (University of Peradeniya).',
    image: './assets/press/blessed-rat-ruhuna-poster.jpg',
    secondaryImage: './assets/press/blessed-rat-ceremony.jpg',
    link: 'https://www.youtube.com/watch?v=I-2hxhEdKAs',
    linkLabel: 'Watch Short Film on YouTube',
  },
  {
    id: 'cs-second-class-upper',
    title: 'BSc (Hons) Computer Science — Second Class Upper Division',
    issuer: 'SLIIT City UNI (Sri Lanka Institute of Information Technology)',
    date: 'Academic Honours',
    rarity: 'HONOURS',
    xp: '+3000 XP',
    description:
      'Achieved Second Class Upper Division Honours in Computer Science, demonstrating strong academic excellence across software engineering, game development, algorithms, databases, and human-computer interaction.',
  },
  {
    id: 'gamora-2026',
    title: 'GAMORA 2026 — Top 6 Finalist (50+ Teams)',
    issuer: 'SESA & IEEE Student Branch, University of Kelaniya // Team Orzio',
    date: '2026',
    rarity: 'FINALIST',
    xp: '+3000 XP',
    description:
      'Led Team Orzio (SLIIT City University) to the Top 6 Finalists out of 50+ competing university teams at the GAMORA 2026 Game Buildathon ("Imagine • Build • Unleash") with our 10-day Unity 3D game "Cursed Island".',
    link: 'https://lnkd.in/p/g6RiHasb',
    linkLabel: 'Watch Cursed Island Gameplay',
  },
  {
    id: 'game-dev-comp',
    title: 'GAME FEST 2026 — 2nd Place (University Category)',
    issuer: 'Department of Computing, SLIIT Kandy UNI // Team Orzio',
    date: '24 July 2026',
    rarity: 'LEGENDARY',
    xp: '+3500 XP',
    description:
      'Secured 2nd Place in the University Category at GAME FEST 2026 — the School and Inter-University Game Development Competition held at SLIIT Kandy UNI — building a complete Unity Engine game within a 6-hour game development challenge with Team Orzio.',
  },
  {
    id: 'published-games',
    title: 'Published Playable Builds on Unity Play & itch.io',
    issuer: 'Unity Play & itch.io Indie Platforms',
    date: '2025 – 2026',
    rarity: 'SHIPPED',
    xp: '+1500 XP',
    description:
      'Successfully packaged and shipped public playable builds — including Road to Heaven (WebGL on Unity Play) and Escape Room: The Code Murders on itch.io.',
    link: 'https://play.unity.com/en/games/569bebe9-b094-48d1-bcec-c1f79f497379/final-2d-game-road-to-heaven',
    linkLabel: 'Launch Unity Play',
  },
  {
    id: 'school-impact',
    title: '40% Administrative Workload Reduction',
    issuer: 'Delta Gemunupura College, Kothmale',
    date: 'October 2025',
    rarity: 'IMPACT',
    xp: '+1400 XP',
    description:
      'Delivered a production Kotlin + Firebase school management system formally accepted by the Zonal Director of Education and Principal, digitizing attendance, student records, and exam tracking.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-gamora-cert',
    title: 'GAMORA 2026 — Top 6 Finalist Certificate',
    category: 'gamefest',
    categoryLabel: 'Gamora 2026',
    caption:
      'Top 6 Finalist out of 50+ teams — Certificate of Achievement awarded to Tharindu Samaranayake of Team Orzio at GAMORA 2026 Game Buildathon (University of Kelaniya).',
    image: './assets/gamora/gamora-certificate.jpg',
  },
  {
    id: 'g-gamora-stage',
    title: 'GAMORA 2026 — Main Auditorium Stage',
    category: 'gamefest',
    categoryLabel: 'Gamora 2026',
    caption:
      'GAMORA 2026 "Imagine • Build • Unleash" Game Buildathon hosted by SESA & IEEE Student Branch, University of Kelaniya.',
    image: './assets/gamora/gamora-stage.jpg',
  },
  {
    id: 'g-gamora-table',
    title: 'Team Orzio — GAMORA 2026 Buildathon Station',
    category: 'gamefest',
    categoryLabel: 'Gamora 2026',
    caption:
      'Team Orzio (SLIIT City University) in action at the GAMORA 2026 finalists table.',
    image: './assets/gamora/gamora-table.jpg',
  },
  {
    id: 'g-gamora-team',
    title: 'Team Orzio — GAMORA 2026 Top 6 Finalists',
    category: 'gamefest',
    categoryLabel: 'Gamora 2026',
    caption:
      'Team Orzio squad after placing Top 6 out of 50+ teams at GAMORA 2026 Game Buildathon, University of Kelaniya.',
    image: './assets/gamora/gamora-team.jpg',
  },
  {
    id: 'g-gf-award',
    title: 'GAME FEST 2026 — 2nd Place Award Ceremony',
    category: 'gamefest',
    categoryLabel: 'Game Fest 2026',
    caption:
      'Receiving the 2nd Place University Category award at SLIIT Kandy UNI Inter-University Game Development Competition.',
    image: './assets/gamefest/gamefest-award.jpg',
  },
  {
    id: 'g-gf-cert',
    title: 'GAME FEST 2026 — Certificate of Achievement',
    category: 'gamefest',
    categoryLabel: 'Game Fest 2026',
    caption:
      'Official Certificate presented to Tharindu Hiran Samaranayake for securing 2nd Place in the University Category (24 July 2026).',
    image: './assets/gamefest/gamefest-certificate.jpg',
  },
  {
    id: 'g-gf-team',
    title: 'Team Orzio — GAME FEST 2026',
    category: 'gamefest',
    categoryLabel: 'Game Fest 2026',
    caption:
      'Team Orzio representing SLIIT City UNI on the GAME FEST 2026 backdrop at SLIIT Kandy UNI.',
    image: './assets/gamefest/gamefest-team.jpg',
  },
  {
    id: 'g-gf-solo',
    title: 'Tharindu Hiran — GAME FEST 2026 Stage',
    category: 'gamefest',
    categoryLabel: 'Game Fest 2026',
    caption:
      'Solo event highlight from the Inter-University Game Development Competition at SLIIT Kandy UNI.',
    image: './assets/gamefest/gamefest-solo.jpg',
  },
  {
    id: 'g-treehouse-village',
    title: 'Hide In The Treehouse — Woodland Village',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Noah’s backyard treehouse and stylized low-poly woodland village built in Unity 3D.',
    image: './assets/projects/treehouse-village.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/hide-in-the-treehouse',
  },
  {
    id: 'g-treehouse-mansion',
    title: 'Hide In The Treehouse — 3-Story Haunted Mansion',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      '10:00 PM arrival at the abandoned 3-story haunted mansion at the edge of the woods.',
    image: './assets/projects/treehouse-mansion.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/hide-in-the-treehouse',
  },
  {
    id: 'g-treehouse-clues',
    title: 'Hide In The Treehouse — Clue Board',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Eerie "Watching Them" investigation board tracking Noah and his five friends.',
    image: './assets/projects/treehouse-clues.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/hide-in-the-treehouse',
  },
  {
    id: 'g-treehouse-escape',
    title: 'Hide In The Treehouse — Midnight Escape',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Story cutscene rescuing friends from the haunted mansion and underground dungeon.',
    image: './assets/projects/treehouse-escape.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/hide-in-the-treehouse',
  },
  {
    id: 'g-cursed-island',
    title: 'Cursed Island — GAMORA 2026 Finalist Game',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Built in 10 days for GAMORA 2026 Game Buildathon — Team Orzio (SLIIT City University) Top 6 Finalist out of 50+ teams.',
    image: './assets/projects/cursed-island.jpg',
    externalUrl: 'https://lnkd.in/p/g6RiHasb',
  },
  {
    id: 'g-kalu-village',
    title: 'Kaluwaragama — Patrolling Village Demon',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Solo 48-hour Unity 6 (URP) survival horror — NavMesh-driven Demon patrolling a haunted moonlit Sri Lankan village.',
    image: './assets/projects/kaluwaragama-village.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/kaluwaragama',
  },
  {
    id: 'g-kalu-underwater',
    title: 'Kaluwaragama — 3D Underwater Pond Swimming',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Full 3D underwater swimming controller diving to recover the cursed Ancient Scepter before time runs out.',
    image: './assets/projects/kaluwaragama-underwater.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/kaluwaragama',
  },
  {
    id: 'g-kalu-mask',
    title: 'Kaluwaragama — Cursed Demon Mask Relic',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'High-tension countdown gameplay searching for the 5 cursed relics with progressive darkness and fog.',
    image: './assets/projects/kaluwaragama-mask.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/kaluwaragama',
  },
  {
    id: 'g-kalu-shrine',
    title: 'Kaluwaragama — 4 Faces Stone Shrine',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption:
      'Atmospheric moonlit shrine housing one of Kaluwaragama’s five cursed relics in Unity 6 URP.',
    image: './assets/projects/kaluwaragama-shrine.jpg',
    externalUrl: 'https://tharindu-hiran.itch.io/kaluwaragama',
  },
  {
    id: 'g-escape',
    title: 'Escape Room: The Code Murders',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption: 'Unity 3D Horror Mystery key visual featuring terminal decryption & chained exit door.',
    image: './assets/projects/escape-room.png',
  },
  {
    id: 'g-road',
    title: 'Road to Heaven — Key Art',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption: 'Stylized 2D pixel adventure artwork with glowing crystal caverns and ethereal skies.',
    image: './assets/projects/road-to-heaven.jpg',
  },
  {
    id: 'g-horror',
    title: 'Drakoz — 3D Character Render',
    category: 'game-art',
    categoryLabel: 'Game Key Art',
    caption: 'High-detail 3D action-horror warrior portrait render for upcoming Unity 3D project.',
    image: './assets/projects/3d-action-horror.jpg',
  },
  {
    id: 'g-times',
    title: 'The Sunday Times Feature',
    category: 'press',
    categoryLabel: 'National Press',
    caption: 'Education Times (Nov 16, 2025): Delta Gemunupura College Receives New School Management System.',
    image: './assets/press/sunday-times.jpg',
  },
  {
    id: 'g-observer',
    title: 'Sunday Observer Feature',
    category: 'press',
    categoryLabel: 'National Press',
    caption: 'Sunday Observer national print coverage of the official handover ceremony with Team Nurox.',
    image: './assets/press/sunday-observer.jpg',
  },
  {
    id: 'g-blessed-rat-ruhuna-poster',
    title: 'Blessed Rat — 2nd Place (Frame by Frame 1.0)',
    category: 'press',
    categoryLabel: 'Film Award',
    caption:
      '2nd Place — Best Short Film at Frame by Frame 1.0 Short Movie Competition 2026, organized by the Rotaract Club of the University of Ruhuna.',
    image: './assets/press/blessed-rat-ruhuna-poster.jpg',
    externalUrl: 'https://www.youtube.com/watch?v=I-2hxhEdKAs',
  },
  {
    id: 'g-blessed-rat-ruhuna-cert',
    title: 'Frame by Frame 2026 — Certificate of Excellence',
    category: 'press',
    categoryLabel: 'Film Award',
    caption:
      'Certificate of Excellence presented to Tharindu Hiran Samaranayake for securing Second Place in Frame by Frame Short Movie Competition 2026 (Rotaract Club of University of Ruhuna).',
    image: './assets/press/blessed-rat-ruhuna-cert.jpg',
    externalUrl: 'https://www.youtube.com/watch?v=I-2hxhEdKAs',
  },
  {
    id: 'g-blessed-rat',
    title: 'Blessed Rat — 3rd Place Short Film Poster',
    category: 'press',
    categoryLabel: 'Film Award',
    caption:
      'Wanderlust Pictures — 3rd Place (Open Category) at Let My Country Awake / Student Literature Festival 2026, University of Peradeniya.',
    image: './assets/press/blessed-rat-award.jpg',
    externalUrl: 'https://www.youtube.com/watch?v=I-2hxhEdKAs',
  },
  {
    id: 'g-blessed-rat-stage',
    title: 'Blessed Rat — Award Ceremony with Prof. Indika Ferdinando',
    category: 'press',
    categoryLabel: 'Film Award',
    caption:
      'Receiving the 3rd Place (Open Category) award & certificates for Blessed Rat from Prof. K. W. K. M. M. W. Indika Ferdinando at E.O.E. Pereira Theatre, University of Peradeniya.',
    image: './assets/press/blessed-rat-ceremony.jpg',
    externalUrl: 'https://www.youtube.com/watch?v=I-2hxhEdKAs',
  },
];
