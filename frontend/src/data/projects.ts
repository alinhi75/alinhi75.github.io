export const projects = [
  {
    title: 'PlusYar Social Events App',
    category: 'Production System - Full Stack & Mobile',
    description: 'Social events and communities app with events, tickets, group chat and communities. I worked across the NestJS/GraphQL backend and the TypeScript/React Native app, from features to App Store and Google Play releases.',
    link: 'https://apps.apple.com/it/app/plusyar/id6642698821?l=en-GB',
    ctaLabel: 'View in App Store',
    icon: '/images/image.png'
  },
  {
    title: 'ISCC Tech CRM',
    category: 'Production System - Backend',
    description: 'Credit-management CRM built by BlueBeeTech for ISCC Fintech, covering customer files, complaints and legal cases. I worked on the Django backend: models, migrations, DRF serializers, business logic, bug fixes and new features on real client data.',
    link: 'https://isccfintech.it/',
    ctaLabel: 'Visit ISCC Fintech',
    icon: '/images/iscc.svg'
  },
  {
    title: 'menu&U',
    category: 'Production System - Backend',
    description: 'Restaurant SaaS for QR ordering and bookings. At BlueBeeTech I built and maintained Django backend functions and REST APIs for the platform.',
    link: 'https://menuandu.com/',
    ctaLabel: 'Visit Platform',
    icon: '/images/menuandu.svg'
  },
  {
    title: 'Railway Open Data Web App',
    category: "Master's Thesis Project",
    description: 'Citizen-facing web app built on an open-source Italian railway data scraper. FastAPI backend with about 25 endpoints for delays, train counts, stations and routes, plus a React and Leaflet frontend with maps, region filters and charts. Station data cleaned and geocoded with OpenStreetMap. Containerised with Docker and Nginx; GitHub Actions publishes multi-arch images to Docker Hub (v1.0, March 2026).',
    link: 'https://github.com/alinhi75/railway-opendata',
    ctaLabel: 'View on GitHub',
    icon: '/images/railway.png'
  },
  {
    title: 'Meme Game',
    category: 'Web-based Game - Course Project',
    description: 'Web-based meme captioning game built for a university course project. Features real-time gameplay, persistent scoring system, and full-stack architecture demonstrating modern web development practices.',
    link: 'https://github.com/alinhi75/MemeGame',
    ctaLabel: 'View Project',
    icon: '/images/memegame.png'
  },
  {
    title: 'Cross Modal Perceptionist',
    category: 'Educational - Bachelor Degree Project',
    description: 'This work digs into a root question in human perception: can face geometry be gleaned from one\'s voices?',
    link: 'https://choyingw.github.io/works/Voice2Mesh/index.html',
    icon: '/images/cmp.png'
  },
  {
    title: 'Kiruna Explorer',
    category: 'Web App - Course Project',
    description: 'Kiruna Explorer is an interactive platform designed to enhance exploration and navigation of the Kiruna region. Built with a focus on user experience, it offers detailed maps, key points of interest, and essential travel information, making it a valuable tool for visitors and residents alike. The project integrates location-based services and rich visuals to provide an immersive, informative experience.',
    link: 'https://github.com/alezemelo/SE2_KirunaExplorer',
    ctaLabel: 'View Project',
    icon: '/images/educational.png'
  },
  {
    title: 'EZelectronics',
    category: 'Web App - Course Project',
    description: 'EZ Electronics is a software application designed to help managers of electronics stores to manage their products and offer them to customers through a dedicated website. Managers can assess the available products, record new ones, and confirm purchases. Customers can see available products, add them to a cart and see the history of their past purchases.',
    link: 'https://github.com/alinhi75/EZelectronics',
    ctaLabel: 'View Project',
    icon : '/images/educational.png'
  }
]

export const highlights = [
  { label: 'Backend', value: 'Python, Django, FastAPI, NestJS' },
  { label: 'Frontend & Mobile', value: 'React, React Native, TypeScript' },
  { label: 'Cloud', value: 'AWS, GCP, Docker, GitHub Actions' },
  { label: 'Data & APIs', value: 'PostgreSQL, REST, GraphQL, OAuth/JWT' }
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    summary: 'Services, APIs, data processing and app code.',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++']
  },
  {
    title: 'Frameworks & Libraries',
    summary: 'Backend services, web interfaces and mobile apps.',
    items: ['Django', 'FastAPI', 'NestJS', 'Node.js', 'Express.js', 'React', 'React Native', 'Next.js', 'Redux Toolkit', 'Apollo Client', 'REST APIs', 'GraphQL', 'OAuth/JWT']
  },
  {
    title: 'Cloud & DevOps',
    summary: 'Deployment, containers and production workflows.',
    items: ['Docker', 'GitHub Actions', 'CI/CD', 'Nginx', 'Kubernetes', 'AWS', 'GCP', 'Git']
  },
  {
    title: 'Databases',
    summary: 'Relational and document databases.',
    items: ['PostgreSQL', 'MySQL', 'MongoDB']
  }
]

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'PlusYar Co.',
    period: 'Jan 2026 - Oct 2026',
    location: 'Remote - Toronto, Canada',
    summary: 'Built features across the NestJS/GraphQL backend and the TypeScript/React Native app of a social events platform, including Communities end to end and real-time chat over WebSocket subscriptions. Implemented Google and Apple Sign-In with JWT refresh tokens, certificate pinning, input sanitisation and a GDPR data-request module. Rebuilt the AWS production environment, handled Firebase and Play signing on GCP, and shipped Android and iOS releases.',
    icon: '/images/image.png'
  },
  {
    role: 'Backend Developer (Python/Django)',
    company: 'BlueBeeTech S.r.l.',
    period: 'Jul 2025 - Mar 2026',
    location: 'Hybrid - Turin, Italy',
    summary: 'Built and maintained Django backends and REST APIs for two production SaaS platforms: menu&U (restaurant QR ordering and bookings) and ISCC Tech (credit-management CRM for customer files, complaints and legal cases). Evolved PostgreSQL models, migrations, DRF serializers and business logic, fixed production bugs, shipped features on real client data, and mentored an intern through code reviews.',
    icon: '/images/BBT.png'
  },
  {
    role: 'Backend Developer',
    company: 'PlusYar Co.',
    period: 'Apr 2025 - Dec 2025',
    location: 'Remote - Toronto, Canada',
    summary: 'Built NestJS/GraphQL services and TypeORM migrations for group chat, media, events and Google Sign-In, plus S3 uploads with an AWS Lambda image-processing function.',
    icon: '/images/image.png'
  },
  {
    role: "Master's Thesis Project",
    company: 'Politecnico di Torino',
    period: 'Oct 2025 - Mar 2026',
    location: 'Turin, Italy',
    summary: 'Built a web app that makes Italian railway open data usable for citizens: a FastAPI REST API for delays, stations and routes, a React/Leaflet frontend with maps and charts, OpenStreetMap geocoding to clean station data, and Docker/Nginx deployment with images published to Docker Hub by GitHub Actions.',
    icon: '/images/POLITO2.png'
  },
  {
    role: 'Backend Developer - Internship',
    company: 'VSABT Co.',
    period: 'Aug 2024 - Dec 2024',
    location: 'Remote - Edinburgh, United Kingdom',
    summary: 'Developed server-side features with Laravel and PHP, designing RESTful APIs that integrated with the front-end and working with the team to find and fix performance bottlenecks and optimise database interactions.',
    icon: '/images/VSABT.png'
  }
]

export const skills = [
  'Python', 'Django', 'FastAPI', 'NestJS', 'TypeScript', 'React', 'React Native', 'AWS', 'GCP', 'Docker', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'OAuth/JWT', 'Git', 'CI/CD'
]
