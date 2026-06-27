export type Project = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;

  /** For the case study experience */
  fullDescription: string;
  heroImage: string;
  galleryImages: string[];
  challenges: string[];
  solutions: string[];
  outcomes: string[];

  technologies: string[];

  thumbnailImage: string;
  gradientAccent: string;

  githubUrl: string;
  liveDemoUrl: string;

  featured: boolean;
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Nebula Commerce',
    category: 'Full‑Stack Platform',
    shortDescription:
      'A premium e-commerce experience with fast search, robust cart flows, and scalable architecture.',
    fullDescription:
      'Nebula Commerce was built to deliver an ultra-responsive shopping experience. The focus was on reliable product discovery, smooth cart interactions, and an architecture that scales as catalog and traffic grow.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe'],
    heroImage: '/src/assets/images/projects/nebula-commerce-hero.png',
    galleryImages: [
      '/src/assets/images/projects/nebula-commerce-1.png',
      '/src/assets/images/projects/nebula-commerce-2.png',
      '/src/assets/images/projects/nebula-commerce-3.png',
    ],
    challenges: [
      'Keep product search snappy under high catalog sizes.',
      'Prevent cart state drift across refreshes and edge sessions.',
      'Design a checkout flow that feels cinematic without sacrificing reliability.',
    ],
    solutions: [
      'Layered search strategies with resilient server-side querying.',
      'Idempotent cart updates and consistent session state synchronization.',
      'Progressive UI transitions with strict validation boundaries.',
    ],
    outcomes: [
      'Faster time-to-product discovery and improved conversion readiness.',
      'Reduced cart inconsistencies and fewer user drop-offs.',
      'A clean foundation for future catalogs, promotions, and subscriptions.',
    ],
    thumbnailImage: '/src/assets/images/projects/nebula-commerce.png',
    gradientAccent:
      'linear-gradient(135deg, rgba(147,51,234,0.55), rgba(59,130,246,0.35))',
    githubUrl: '#',
    liveDemoUrl: '#',
    featured: true,
  },
  {
    id: 'p2',
    title: 'Aurora Analytics',
    category: 'UI Engineering',
    shortDescription:
      'A cinematic dashboard UI with data visualization patterns and resilient state handling.',
    fullDescription:
      'Aurora Analytics explores premium UI engineering for data-heavy experiences. The goal was to create a dashboard that feels responsive, legible, and immersive while handling frequent state changes.',
    technologies: [
      'React',
      'Framer Motion',
      'Charts',
      'Design Systems',
      'Testing',
    ],
    heroImage: '/src/assets/images/projects/aurora-analytics-hero.png',
    galleryImages: [
      '/src/assets/images/projects/aurora-analytics-1.png',
      '/src/assets/images/projects/aurora-analytics-2.png',
      '/src/assets/images/projects/aurora-analytics-3.png',
    ],
    challenges: [
      'Maintain layout stability with dynamic datasets and async loads.',
      'Deliver interactions that feel premium without distracting motion.',
      'Ensure accessibility and readability across device sizes.',
    ],
    solutions: [
      'A consistent design system layer for typography and spacing.',
      'Motion primitives tuned for subtle, high-fidelity reveals.',
      'Resilient rendering strategies for charts and skeleton states.',
    ],
    outcomes: [
      'A cohesive UI language for complex data and frequent updates.',
      'Improved comprehension with clearer hierarchy and spacing.',
      'A scalable pattern library for future dashboard features.',
    ],
    thumbnailImage: '/src/assets/images/projects/aurora-analytics.png',
    gradientAccent:
      'linear-gradient(135deg, rgba(59,130,246,0.55), rgba(109,40,217,0.35))',
    githubUrl: '#',
    liveDemoUrl: '#',
    featured: true,
  },
  {
    id: 'p3',
    title: 'Orbit Studio',
    category: 'Modern Web Experience',
    shortDescription:
      'A polished marketing/portfolio foundation featuring performance-minded interactions and clean UX.',
    fullDescription:
      'Orbit Studio is a modern web experience template built with performance and polish in mind. The case study demonstrates how to combine smooth scrolling, cinematic motion, and clean UI structure.',
    technologies: ['React', 'Vite', 'GSAP', 'ScrollTrigger', 'Lenis'],
    heroImage: '/src/assets/images/projects/orbit-studio-hero.png',
    galleryImages: [
      '/src/assets/images/projects/orbit-studio-1.png',
      '/src/assets/images/projects/orbit-studio-2.png',
      '/src/assets/images/projects/orbit-studio-3.png',
    ],
    challenges: [
      'Coordinate multiple animation systems without visual jitter.',
      'Ensure scroll behavior stays smooth on low-power devices.',
      'Keep interactions subtle while maintaining a premium feel.',
    ],
    solutions: [
      'Lean integration boundaries between smooth scrolling and reveal animations.',
      'Careful tuning of motion durations, easing, and viewport triggers.',
      'Consistent layout constraints to prevent overflow and shifting.',
    ],
    outcomes: [
      'A premium, galaxy-inspired presentation layer with stable performance.',
      'Improved navigation continuity through structured sections.',
      'A foundation for case study pages with consistent visual rhythm.',
    ],
    thumbnailImage: '/src/assets/images/projects/orbit-studio.png',
    gradientAccent:
      'linear-gradient(135deg, rgba(109,40,217,0.55), rgba(59,130,246,0.35))',
    githubUrl: '#',
    liveDemoUrl: '#',
    featured: true,
  },
];
