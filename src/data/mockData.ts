import { ServiceItem, PortfolioItem, TeamMember, Testimonial, FAQItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-graphic-design',
    title: 'UI/UX & Graphic Design',
    shortDesc: 'Human-centric interface design, pixel-perfect graphic assets, brand identity systems, Figma wireframing, and interactive user experience prototypes.',
    fullDesc: 'Elevate your brand presence and user engagement. We craft bespoke design systems, high-converting marketing graphic assets, vector illustrations, and intuitive user flows optimized for desktop and mobile.',
    iconName: 'Palette',
    accentColor: 'secondary',
    deliverables: [
      'Comprehensive Design Systems & Component Libraries',
      'High-Fidelity Figma Wireframes & Prototypes',
      'Brand Identity, Logos & Graphic Marketing Assets',
      'User Journey Mapping & Usability Testing',
      'Design Tokens for Seamless Developer Handoff'
    ],
    techStack: ['Figma', 'Adobe Creative Suite', 'Illustrator', 'Protopie', 'Tailwind CSS'],
    avgTimeline: '2 - 4 Weeks'
  },
  {
    id: 'html-css-dev',
    title: 'HTML & CSS Web Development',
    shortDesc: 'Pixel-perfect, lightweight, and ultra-responsive web layouts built using standard HTML5, CSS3, Tailwind CSS, and WCAG accessibility compliance.',
    fullDesc: 'We craft lightning-fast web pages with clean semantic markup, custom CSS animations, fluid responsive design for all device viewports, and sub-second load performance.',
    iconName: 'Code',
    accentColor: 'primary',
    deliverables: [
      'Semantic HTML5 & Modern CSS3 Layouts',
      'Tailwind CSS Utility Styling & Themes',
      'WCAG 2.1 AA Accessibility Compliance',
      'Fluid Mobile-First Responsive Breakpoints',
      'Core Web Vitals 95+ Score Optimization'
    ],
    techStack: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'PostCSS'],
    avgTimeline: '1 - 3 Weeks'
  },
  {
    id: 'react-next-dev',
    title: 'React & Next.js Frontend',
    shortDesc: 'Modern single-page and server-rendered web applications built with React, Next.js, and TypeScript for high speed, SEO, and interactive polish.',
    fullDesc: 'Build high-traffic web applications with React and Next.js. We implement server-side rendering (SSR), static site generation (SSG), state management, and smooth motion transitions.',
    iconName: 'Layout',
    accentColor: 'primary',
    deliverables: [
      'Next.js Server-Side Rendering (SSR) & SSG',
      'React Stateful Components & Custom Hooks',
      'TypeScript Integration for Complete Type Safety',
      'Dynamic Routing & State Management',
      'Sub-Second Global Edge CDN Deployment'
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    avgTimeline: '4 - 8 Weeks'
  },
  {
    id: 'node-backend-dev',
    title: 'Node.js Backend & API Dev',
    shortDesc: 'Scalable RESTful & GraphQL APIs, Node.js microservices, WebSocket real-time servers, and secure database architectures.',
    fullDesc: 'Power your frontend applications with dependable server infrastructure. We engineer high-throughput Node.js services, database connections, authentication engines, and background worker queues.',
    iconName: 'Terminal',
    accentColor: 'accent',
    deliverables: [
      'RESTful & GraphQL API Architecture',
      'Real-Time WebSocket Streaming Communication',
      'Database Schema Design & ORM Integration',
      'JWT Auth, OAuth 2.0 & Role-Based Access Control',
      'Serverless & Express Microservices'
    ],
    techStack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis'],
    avgTimeline: '4 - 6 Weeks'
  },
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development',
    shortDesc: 'Cross-platform iOS and Android applications utilizing React Native and Flutter with native performance, offline resilience, and fluid UX.',
    fullDesc: 'Custom mobile applications engineered for scale. We handle native device integrations, offline data persistence, biometrics, real-time push notifications, and App Store publishing.',
    iconName: 'Smartphone',
    accentColor: 'secondary',
    deliverables: [
      'Cross-Platform iOS & Android Native Builds',
      'Offline-First Sync & Local Storage',
      'Biometric Security & Push Notifications',
      'App Store & Google Play Publishing',
      'Native Device Camera & Location API Access'
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    avgTimeline: '6 - 10 Weeks'
  },
  {
    id: 'python-ai-dev',
    title: 'Python & AI Engineering',
    shortDesc: 'Integrating Large Language Models (LLMs), Gemini API, custom AI agents, Python automation, and machine learning data pipelines.',
    fullDesc: 'Transform your platform with artificial intelligence. We build custom RAG architectures, specialized LLM agents, Python scraping/automation bots, and predictive data pipelines.',
    iconName: 'Sparkles',
    accentColor: 'primary',
    deliverables: [
      'Gemini API & Custom LLM Agent Workflows',
      'Retrieval-Augmented Generation (RAG) Search',
      'Python Data Processing & Automation Pipelines',
      'Vector Database Setup & Semantic Search',
      'FastAPI Microservices for Machine Learning'
    ],
    techStack: ['Python', 'Gemini API', 'PyTorch', 'LangChain', 'FastAPI', 'Pinecone'],
    avgTimeline: '4 - 8 Weeks'
  },
  {
    id: 'quality-testing',
    title: 'Quality Testing & QA',
    shortDesc: 'Rigorous automated and manual quality testing, cross-browser compatibility, regression suites, load testing, and security bug auditing.',
    fullDesc: 'Ensure defect-free software deployment. Our QA engineers execute static analysis, dynamic end-to-end user journey tests, performance benchmarks, and security audits before every release.',
    iconName: 'ShieldCheck',
    accentColor: 'accent',
    deliverables: [
      'Automated End-to-End (E2E) Test Suites',
      'Cross-Browser & Multi-Device Compatibility QA',
      'Load, Stress & Performance Benchmarking',
      'OWASP Top 10 Security & Bug Audits',
      'Continuous Integration Testing Pipelines'
    ],
    techStack: ['Cypress', 'Playwright', 'Jest', 'Postman', 'SonarQube'],
    avgTimeline: '2 - 3 Weeks'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Growth',
    shortDesc: 'Data-driven digital marketing campaigns, Search Engine Optimization (SEO), conversion rate optimization (CRO), and content growth strategies.',
    fullDesc: 'Scale your user acquisition and brand reach. We deliver targeted SEO strategies, performance analytics tracking, social media growth, and paid ad campaign management for measurable ROI.',
    iconName: 'TrendingUp',
    accentColor: 'secondary',
    deliverables: [
      'Technical SEO Audits & Keyword Strategy',
      'Conversion Rate Optimization (CRO)',
      'Google Analytics 4 & Custom Tracking Dashboards',
      'Performance Marketing & Paid Ad Management',
      'Social Media & Content Growth Strategy'
    ],
    techStack: ['Google Analytics', 'SEMrush', 'Meta Ads', 'Google Ads', 'Hotjar'],
    avgTimeline: 'Ongoing / Monthly'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'talent-os-recruitment-platform',
    title: 'Talent OS — UX Case Study',
    category: 'AI & ML',
    shortDesc: 'A cinematic UX case study for an AI-assisted enterprise HR recruitment platform designed for speed, confidence, and explainable decisions.',
    fullDesc: 'Behind every offer is a chain of recruiters, hiring managers, staffing leaders, policies, and candidate signals. Talent OS translates complex hiring operations into an explainable, intelligent workspace connecting vacancy creation to final offer release.',
    clientName: 'Talent OS Enterprise',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Decision SLA', value: '40% Faster' },
      { label: 'AI Fit Accuracy', value: '94% Match' },
      { label: 'User Adoption', value: '100% Onboard' }
    ],
    tags: ['UI/UX Design', 'Enterprise SaaS', 'AI & Gemini', 'Design System', 'HR Tech'],
    challenge: 'Recruiters navigated disconnected actions and dense operational dashboards while hiring managers lacked focused approval context and early risk visibility.',
    solution: 'Engineered an explainable AI candidate recommendation engine, structured 5-chapter hiring journey, and tailored persona-based views for CEOs, Design Leads, and HR Leaders.',
    testimonial: {
      quote: "My role was to translate complex hiring operations into an experience people could use with speed, trust and clarity.",
      author: "Product Designer",
      role: "Lead UX Architect"
    }
  },
  {
    id: 'asset-management-portal',
    title: 'Global Asset Management Portal',
    category: 'Fintech',
    shortDesc: 'A high-security wealth management platform handling over $4.2B in transactional volume with sub-millisecond real-time portfolio analytics.',
    fullDesc: 'Nexus Digital engineered a unified enterprise web platform for an international private equity firm. The system aggregates global asset feeds, executes automated compliance checks, and displays multi-currency analytics via custom WebGL charts.',
    clientName: 'Aura Capital Global',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Latency Reduction', value: '78%' },
      { label: 'Assets Processed', value: '$4.2B+' },
      { label: 'Security Score', value: '100%' }
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'WebGL'],
    challenge: 'The client relied on legacy monolithic desktop tools that struggled with latency during market open spikes, creating data synchronization delays across regional trading desks.',
    solution: 'We re-architected the system into a micro-frontend structure backed by WebSocket streaming channels and Redis caching layers, delivering sub-50ms data updates under heavy load.',
    testimonial: {
      quote: "Nexus Digital delivered a institutional-grade platform in 12 weeks. Their technical rigor saved us millions in infrastructure costs.",
      author: "Marcus Thorne",
      role: "Chief Technology Officer, Aura Capital"
    }
  },
  {
    id: 'predictive-healthcare-platform',
    title: 'Predictive Healthcare Analysis',
    category: 'HealthTech',
    shortDesc: 'Leveraging custom machine learning models and Gemini LLMs to predict patient clinical risk scores and streamline medical resource allocation.',
    fullDesc: 'A HIPAA-compliant health telemetry suite created for a hospital network. The platform correlates EHR data with continuous vital streams to alert care teams to critical patient deteriorations up to 4 hours earlier.',
    clientName: 'BioHealth Systems',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Early Risk Warning', value: '4.2 hrs' },
      { label: 'Patient Outcomes', value: '+34%' },
      { label: 'HIPAA Audited', value: 'Certified' }
    ],
    tags: ['Python', 'PyTorch', 'Gemini API', 'Next.js', 'Docker'],
    challenge: 'Hospital staff faced notification fatigue from unstructured alert streams, leading to delayed responses to subtle physiological markers.',
    solution: 'Engineered an AI filter pipeline using multi-modal Transformers that synthesizes vital trends and generates concise, prioritized clinical summaries for nurses.',
    testimonial: {
      quote: "The intuitive UI and predictive accuracy have directly improved ICU response times. A game-changer for digital healthcare.",
      author: "Dr. Elena Rostova",
      role: "VP of Medical Informatics, BioHealth"
    }
  },
  {
    id: 'autonomous-supply-chain',
    title: 'Autonomous Supply Chain Engine',
    category: 'SaaS',
    shortDesc: 'AI-driven logistics optimization platform automating route dispatch, warehouse inventory management, and carbon footprint tracking.',
    fullDesc: 'Built for an international freight conglomerate, this enterprise SaaS orchestrates 12,000+ daily cargo shipments across air, sea, and land channels with real-time IoT tracking.',
    clientName: 'Veloce Logistics',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Fuel Savings', value: '22%' },
      { label: 'On-time Dispatch', value: '99.4%' },
      { label: 'Daily Active Ships', value: '12k+' }
    ],
    tags: ['React Native', 'Node.js', 'GraphQL', 'Google Cloud', 'Mapbox'],
    challenge: 'Legacy tracking methods resulted in 15% cargo delays due to static routing during weather disruptions and port bottlenecks.',
    solution: 'Implemented real-time route re-calculation using dynamic geospatial optimization algorithms and IoT sensor webhooks.',
    testimonial: {
      quote: "Nexus Digital built the single most reliable logistics application in our 20-year history. Outstanding execution.",
      author: "Siddharth Mehta",
      role: "Head of Operations, Veloce Global"
    }
  },
  {
    id: 'cyber-threat-matrix',
    title: 'Next-Gen Cyber Threat Matrix',
    category: 'CyberSecurity',
    shortDesc: 'Real-time security operations center dashboard monitoring zero-day threats and network anomaly spikes for cloud enterprises.',
    fullDesc: 'A SOC visualizer providing security teams with live topology maps, attack vector graph databases, and automated firewall rule deployment.',
    clientName: 'ShieldGrid Security',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'MTTD Reduction', value: '65%' },
      { label: 'Events / Sec', value: '500k' },
      { label: 'Zero-Day Response', value: '< 2 min' }
    ],
    tags: ['TypeScript', 'D3.js', 'Go', 'Kubernetes', 'Elasticsearch'],
    challenge: 'Security analysts were overwhelmed by millions of raw log entries with slow query response times.',
    solution: 'Designed a high-density dashboard with GPU-accelerated canvas rendering and intelligent anomaly clustering.',
    testimonial: {
      quote: "Our threat response time dropped from hours to seconds. Nexus Digital sets the gold standard for security UI.",
      author: "Rachel Vance",
      role: "Chief Information Security Officer"
    }
  },
  {
    id: 'omnichannel-commerce',
    title: 'Luxury Omnichannel Commerce',
    category: 'E-Commerce',
    shortDesc: 'Headless e-commerce platform with 3D product previews, instant checkout, and personalized AI shopping recommendations.',
    fullDesc: 'A luxury fashion brand storefront built on Next.js and Shopify Plus, featuring 3D interactive models, sub-second page transitions, and localized currency engines.',
    clientName: 'Maison Noir',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Conversion Lift', value: '+42%' },
      { label: 'Average Order Value', value: '+28%' },
      { label: 'Page Speed Index', value: '99/100' }
    ],
    tags: ['Next.js', 'Tailwind CSS', 'Shopify API', 'Three.js', 'Stripe'],
    challenge: 'High drop-off rate on mobile due to heavy images and unoptimized checkout steps on their legacy storefront.',
    solution: 'Replaced monolithic storefront with a headless edge-rendered React app with dynamic image optimization and 1-click payment sheets.',
    testimonial: {
      quote: "Our online sales doubled in the first quarter post-relaunch. The aesthetic quality matches our physical boutiques.",
      author: "Antoine Duprat",
      role: "Managing Director, Maison Noir"
    }
  },
  {
    id: 'collaborative-ai-canvas',
    title: 'Real-Time Collaborative AI Canvas',
    category: 'AI & ML',
    shortDesc: 'Multi-user infinite whiteboard for generative design and prompt engineering with live multiplayer cursor sync.',
    fullDesc: 'An innovative creative suite allowing product teams to visually map user flows, generate AI mockups on the fly, and collaborate in real time using CRDT technology.',
    clientName: 'CanvasMind Inc',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    metrics: [
      { label: 'Concurrent Users', value: '50k+' },
      { label: 'Sync Delay', value: '12ms' },
      { label: 'Productivity Boost', value: '3x' }
    ],
    tags: ['React', 'WebSockets', 'Canvas API', 'Gemini API', 'WebAssembly'],
    challenge: 'Ensuring conflict-free multiplayer editing across thousands of simultaneous canvas nodes without UI jitter.',
    solution: 'Implemented dynamic spatial indexing and conflict-free replicated data types (CRDTs) over WebAssembly state sync.',
    testimonial: {
      quote: "Nexus Digital built a seamless WebAssembly canvas that feels as responsive as native desktop software.",
      author: "Sarah Jenkins",
      role: "Founder & CEO, CanvasMind"
    }
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'alex-mercer',
    name: 'Alex Mercer',
    role: 'Founder & Chief Architect',
    bio: 'Former Lead Systems Architect at Big Tech with 14+ years building high-concurrency systems and cloud infrastructures.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    specialties: ['Distributed Systems', 'Cloud Architecture', 'System Scaling'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 'devon-chen',
    name: 'Devon Chen',
    role: 'VP of Engineering',
    bio: 'Pioneer in full-stack TypeScript and AI agent integration. Spearheads Nexus technical standards and code craftsmanship.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    specialties: ['React & Next.js', 'LLM Architectures', 'Node.js Performance'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    role: 'Head of Product Design',
    bio: 'Award-winning product designer focused on complex enterprise visual design, accessibility, and fluid micro-interactions.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    specialties: ['Design Systems', 'UX Architecture', 'Interactive Motion'],
    linkedinUrl: 'https://linkedin.com'
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Principal Security Lead',
    bio: 'Certified ethical hacker and SOC2 auditor specializing in zero-trust cloud security and OWASP vulnerability defense.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    specialties: ['Penetration Testing', 'SOC2 / HIPAA Compliance', 'Cryptography'],
    githubUrl: 'https://github.com'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Nexus Digital didn't just build our application; they redefined our technical trajectory. Their engineering standard and delivery speed are truly world-class.",
    author: "Rajesh Sharma",
    role: "Chief Technology Officer",
    company: "FinTech Vantage",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    rating: 5
  },
  {
    id: '2',
    quote: "From initial architecture discovery to final deployment, communication was transparent and deliverables were flawless. Sub-50ms global latency achieved.",
    author: "Priya Sundaram",
    role: "Head of Digital Engineering",
    company: "TechAxis Global",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    rating: 5
  },
  {
    id: '3',
    quote: "Their AI engineering team helped us deploy a custom Gemini RAG pipeline in 6 weeks that automates 75% of our tier-1 enterprise queries.",
    author: "Aarav Patel",
    role: "Founder & CEO",
    company: "PayFlow India",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    rating: 5
  },
  {
    id: '4',
    quote: "The UI/UX design and mobile app engineering surpassed all our expectations. Our user retention jumped by 42% within two months of launch.",
    author: "Claire Sterling",
    role: "VP of Product",
    company: "OmniCorp Global",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
    rating: 5
  },
  {
    id: '5',
    quote: "Working with Nexus Digital felt like having an elite internal engineering team. Their focus on clean code, security, and scalability is phenomenal.",
    author: "Ananya Rao",
    role: "Director of AI & Analytics",
    company: "CloudScale Systems",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    rating: 5
  },
  {
    id: '6',
    quote: "Exceptional craftsmanship. They delivered a high-throughput microservices backend that effortlessly scaled during our peak traffic season.",
    author: "David K. Ross",
    role: "Chief Operating Officer",
    company: "SaaSify Cloud",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300",
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does a typical software project take from start to finish?",
    answer: "Most MVP and core web applications take between 6 to 12 weeks. Enterprise platforms with complex AI or microservice architectures range from 3 to 6 months. We break down projects into 2-week agile sprints with working continuous demos.",
    category: "general"
  },
  {
    question: "Do I retain 100% intellectual property (IP) and code ownership?",
    answer: "Yes, absolutely. Upon final milestone approval, 100% of the code, designs, documentation, and cloud architecture assets are assigned to your organization with zero recurring licensing fees from Nexus Digital.",
    category: "security"
  },
  {
    question: "How do you handle post-launch maintenance and support?",
    answer: "We offer dedicated post-launch SLA support retainers including 24/7 uptime monitoring, security patching, cloud optimization, and ongoing feature development to ensure long-term platform health.",
    category: "process"
  },
  {
    question: "What engagement models do you support for custom software?",
    answer: "We offer fixed-scope milestone delivery for defined projects as well as dedicated engineering pods for evolving product roadmaps. All contracts include transparent deliverables, milestone reviews, and clear acceptance criteria.",
    category: "general"
  },
  {
    question: "Can your team integrate with our existing in-house engineers?",
    answer: "Yes! We frequently operate as an augmented engineering pod or embedded specialist team, adopting your Jira workflows, GitHub PR review standards, and Slack channels seamlessly.",
    category: "process"
  }
];
