export type ProjectType = 'SaaS & Platforms' | 'E-Commerce' | 'Dashboards' | 'Websites';

export interface Project {
  title: string;
  /** Used where space is tight, such as the hero table. */
  shortTitle?: string;
  type: ProjectType;
  description: string;
  architecture: string;
  tags: string[];
  /** Public source repository. Leave out when there is none; never link to the GitHub profile. */
  repo?: string;
  /** Live site. Leave out when the project is internal. */
  url?: string;
  /** Screenshot of the site, live or run locally, 800x500, in public/projects. */
  image?: string;
}

export const projectTypes: ProjectType[] = ['SaaS & Platforms', 'E-Commerce', 'Dashboards', 'Websites'];

export const projects: Project[] = [
  {
    title: 'FSqlStudio (FSQL)',
    shortTitle: 'FSqlStudio',
    type: 'SaaS & Platforms',
    description: 'Modern SQL IDE for Oracle Fusion Cloud with smart autocomplete, multi-tab queries, and one-click Excel export, available on web and desktop.',
    architecture: 'React.js and TypeScript frontend with a Monaco-powered SQL editor, Redux Toolkit state, and Node.js/Express REST APIs with JWT authentication, backed by MySQL and a Qdrant vector database.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Qdrant', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'JWT', 'REST APIs'],
    url: 'https://fsql.sirasoft.tech/',
    image: '/projects/fsqlstudio.webp',
  },
  {
    title: 'Asian School of Business (ASB)',
    shortTitle: 'Asian School of Business',
    type: 'SaaS & Platforms',
    description: 'Enterprise educational platform supporting academic portals, dynamic course scheduling, and real-time student dashboards.',
    architecture: 'Robust Next.js App Router with Server-Side Rendering (SSR), typed Node.js/Express API services, JWT stateless authentication, and Redux Toolkit state sync.',
    tags: ['Next.js', 'SSR', 'TypeScript', 'Node.js', 'Redux Toolkit', 'JWT', 'Tailwind CSS'],
  },
  {
    title: 'Meii AI Platform',
    type: 'Dashboards',
    description: 'Sophisticated AI analytics dashboard displaying predictive charts, model metrics, and automated conversational prompts.',
    architecture: 'Engineered with React.js and comprehensive Ant Design (AntD) design systems, backed by Node.js REST services and AWS S3 model artifact storage.',
    tags: ['React.js', 'TypeScript', 'Ant Design', 'Node.js', 'AWS S3', 'REST APIs'],
    url: 'https://meii.ai',
    image: '/projects/meii.webp',
  },
  {
    title: 'Commercial Billing / POS / Inventory Platform',
    shortTitle: 'Billing & POS',
    type: 'Dashboards',
    description: 'Comprehensive billing, POS, and inventory management platform handling real-time stock deductions, invoice generation, and financial analytics.',
    architecture: 'React TypeScript frontend styled with Material UI (MUI), communicating with a high-performance backend with MongoDB aggregation pipelines and indexing.',
    tags: ['React.js', 'TypeScript', 'Material UI', 'MongoDB', 'Node.js', 'REST APIs'],
    repo: 'https://github.com/gunasekaran-selvarasu/guna_pos',
  },
  {
    title: 'RadPrix E-Commerce',
    shortTitle: 'RadPrix',
    type: 'E-Commerce',
    description: 'A premium, high-availability fashion storefront featuring automated inventory synchronization, smart search, and optimized checkout flow.',
    architecture: 'Powered by Next.js Server Components, relational MySQL order schema, Tailwind CSS styling, auto-scaling EC2 instances, and dual RazorPay/PayPal gateways.',
    tags: ['Next.js', 'SSR', 'MySQL', 'Node.js', 'Tailwind CSS', 'RazorPay', 'PayPal', 'AWS EC2'],
  },
  {
    title: 'Velaan Mandi B2B Marketplace',
    shortTitle: 'Velaan Mandi',
    type: 'E-Commerce',
    description: 'Agricultural digital marketplace connecting local farming communities directly with wholesale vendors, providing real-time pricing indicators and demand metrics.',
    architecture: 'Engineered using Next.js Server-Side Rendering (SSR) for dynamic catalog loading, backed by scalable relational MySQL datastores and secure RazorPay payment verification.',
    tags: ['Next.js', 'SSR', 'React.js', 'MySQL', 'Node.js', 'RazorPay', 'Tailwind CSS'],
  },
  {
    title: 'GS Audit Report System',
    shortTitle: 'GS Audit Reports',
    type: 'Dashboards',
    description: 'Real-time auditing dashboard capturing system logs, generating comprehensive PDF files, and securing admin operations with multi-factor tokens.',
    architecture: 'Fullstack application utilizing Material UI (MUI) components, Node.js backend endpoints, OTP/MFA authentication, and AWS S3 secure report storage.',
    tags: ['React.js', 'Material UI', 'Node.js', 'AWS Amplify', 'AWS S3', 'OTP Auth', 'JWT'],
  },
  {
    title: 'Sofa33 Customizer',
    type: 'E-Commerce',
    description: 'Interactive high-end home furnishing store featuring virtual 3D customization logic, smart freight estimates, and responsive product previews.',
    architecture: 'Assembled utilizing responsive React states, Node.js API handlers, Redis caching layers, and PayPal international checkouts with automated webhooks.',
    tags: ['Next.js', 'React.js', 'Tailwind CSS', 'Node.js', 'Redis', 'AWS S3', 'PayPal'],
  },
  {
    title: 'Dgiverse Web Application',
    shortTitle: 'Dgiverse',
    type: 'Websites',
    description: 'Fast-loading marketing and business portal engineered for high-speed search engine indexing, SSR performance, and responsive scaling.',
    architecture: 'Next.js SSR architecture with static path generation, search optimized indexing headers, and custom Material UI (MUI) design layouts.',
    tags: ['Next.js', 'SSR', 'Material UI', 'TypeScript', 'Node.js', 'SEO Optimization'],
  },
  {
    title: 'Tradewave International',
    type: 'Websites',
    description: 'Global trading and import-export catalog portal supporting inquiry channels, products directory, and logistics checklists.',
    architecture: 'Built with fullstack MVC architecture, PHP/Laravel controllers, and relational MySQL schemas with localized indexing.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'REST APIs'],
    url: 'https://tradewaveintl.com',
    image: '/projects/tradewave.webp',
  },
  {
    title: 'Zova Canteen',
    type: 'E-Commerce',
    description: 'Production food ordering platform for a corporate canteen with dynamic ordering, cart management, and inventory tracking.',
    architecture: 'Fullstack architecture featuring a Node.js and Express backend, relational MySQL database, and responsive frontend UI.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    image: '/projects/zova.webp',
  },
  {
    title: 'HireMe Recruitment Platform',
    shortTitle: 'HireMe',
    type: 'SaaS & Platforms',
    description: 'Custom recruitment and talent placement portal facilitating resumes indexing, vacancy updates, and candidate assessment pipelines.',
    architecture: 'React.js SPA with Material UI and Tailwind CSS, integrating JWT authentication, candidate evaluation workflows, and paginated API queries.',
    tags: ['React.js', 'Material UI', 'TypeScript', 'Tailwind CSS', 'JWT', 'REST APIs'],
  },
  {
    title: 'Touchmark Descience Agency',
    shortTitle: 'Touchmark Descience',
    type: 'Websites',
    description: 'Interactive corporate portfolio website for a creative design agency, focusing on premium branding, smooth scroll dynamics, and responsive grid layouts.',
    architecture: 'Built with React.js, Custom CSS Animations, and Framer Motion. Engineered for low-latency graphics loading and high accessibility scores.',
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    url: 'https://touchmarkdes.com',
    image: '/projects/touchmark.webp',
  },
  {
    title: 'SriMurugan Hardwares',
    type: 'Websites',
    description: 'Comprehensive product catalog and corporate site for a large retail hardware and machinery merchant.',
    architecture: 'Custom WordPress configuration with relational MySQL schema tuning, customized child theme, and search indexing.',
    tags: ['WordPress', 'PHP', 'MySQL', 'SEO Caching'],
    url: 'https://srimuruganhardwares.com/',
    image: '/projects/srimurugan.webp',
  },
  {
    title: 'Rupinis',
    type: 'Websites',
    description: 'Corporate website for a premium beauty salon chain, detailing services catalogs, location mapping, and booking links.',
    architecture: 'WordPress child-theme customization, responsive typography, media loading optimizations, and localized SEO plugins.',
    tags: ['WordPress', 'PHP', 'MySQL', 'Responsive Grid'],
    url: 'https://rupinis.com/',
    image: '/projects/rupinis.webp',
  },
  {
    title: 'Raincentre',
    type: 'Websites',
    description: 'Information and resources hub for an environmental NGO specializing in rain-water harvesting initiatives and public education programs.',
    architecture: 'WordPress CMS structure, accessibility-focused grids, and optimized asset hosting to deliver low-bandwidth resources.',
    tags: ['WordPress', 'PHP', 'MySQL', 'NGO Portal', 'SEO'],
    url: 'https://raincentre.net/',
    image: '/projects/raincentre.webp',
  },
];
