import type { Article } from '../types/article.js';

export const articles: Article[] = [
  {
    slug: 'frontend-architecture-patterns',
    title: 'Frontend Architecture Patterns That Scale (Without Bloat)',
    category: 'Front-End Engineering',
    shortSummary:
      'A practical guide to structuring React apps using clear boundaries, predictable data flow, and premium UI composition.',
    readingTime: '7 min',
    publishedDate: '2026-03-05',
    coverImage: '/src/assets/hero.png',
    author: {
      name: 'Harish',
      role: 'UI Engineering',
      avatarImage: '/src/assets/typescript.svg',
    },
    tags: ['Architecture', 'React', 'TypeScript'],
    content: {
      blocks: [
        {
          type: 'heading',
          text: 'Start with boundaries, not components',
        },
        {
          type: 'paragraph',
          text: 'Placeholder article content for the Articles module. Replace blocks later with real content sources while preserving the same page structure and visuals.',
        },
        {
          type: 'paragraph',
          text: 'Future improvements: local storage search caching, CMS integration, and code highlighting.',
        },
      ],
      codeBlocks: [
        {
          language: 'ts',
          code: 'export const idea = "Build stable UI foundations";',
        },
      ],
    },
  },
  {
    slug: 'glassy-ui-typography',
    title: 'Glassy UI & Typography: Building Readable Depth',
    category: 'Design Systems',
    shortSummary:
      'How to keep glassmorphism elegant by controlling contrast, hierarchy, and spacing rhythm.',
    readingTime: '5 min',
    publishedDate: '2026-03-18',
    coverImage: '/src/assets/hero.png',
    author: {
      name: 'Harish',
      role: 'Product Engineering',
      avatarImage: '/src/assets/vite.svg',
    },
    tags: ['Typography', 'Glassmorphism', 'UI'],
    content: {
      blocks: [
        {
          type: 'heading',
          text: 'Contrast is the real glass',
        },
        {
          type: 'paragraph',
          text: 'Placeholder article content. The details page will render content blocks and code placeholders as layout-only for now.',
        },
      ],
      codeBlocks: [
        {
          language: 'css',
          code: '.glass { backdrop-filter: blur(12px); }',
        },
      ],
    },
  },
  {
    slug: 'motion-safety',
    title: 'Motion Safety: Combining GSAP + Framer Motion Carefully',
    category: 'Front-End Engineering',
    shortSummary:
      'A checklist for blending animation systems without creating jitter, layout shifts, or UX distraction.',
    readingTime: '6 min',
    publishedDate: '2026-04-01',
    coverImage: '/src/assets/hero.png',
    author: {
      name: 'Harish',
      role: 'Full-Stack / UI',
      avatarImage: '/src/assets/typescript.svg',
    },
    tags: ['GSAP', 'Motion', 'Performance'],
    content: {
      blocks: [
        {
          type: 'heading',
          text: 'Animate the right layer',
        },
        {
          type: 'paragraph',
          text: 'Placeholder article content for the Articles module foundation. No backend, no markdown parsing.',
        },
      ],
      codeBlocks: [
        {
          language: 'js',
          code: 'gsap.to(el, { opacity: 1, duration: 0.4 })',
        },
      ],
    },
  },
];

