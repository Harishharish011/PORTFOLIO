// GitHub Activity integration (frontend-safe; API-ready placeholders).
// NOTE: This Phase keeps the portfolio stable without requiring backend/auth.

export type GithubProfileDTO = {
  username: string;
  avatarUrl: string;
  bio?: string;
  followers: number;
  following: number;
  publicRepos: number;
};

export type GithubRepoDTO = {
  name: string;
  description?: string;
  language?: string;
  stars?: number;
  updatedAt?: string;
  htmlUrl: string;
};

const DEFAULT_PROFILE: GithubProfileDTO = {
  username: 'Harishharish011',
  avatarUrl: 'https://avatars.githubusercontent.com/u/0?v=4',
  bio: 'Building thoughtful, scalable web experiences.',
  followers: 0,
  following: 0,
  publicRepos: 0,
};

// Placeholder repository list (kept deterministic). Replace with real GitHub API later.
const DEFAULT_REPOS: GithubRepoDTO[] = [
  {
    name: 'portfolio',
    description: 'Portfolio / landing page experiments (placeholder).',
    language: 'TypeScript',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
  {
    name: 'projects',
    description: 'Selected projects showcasing UI/engineering work (placeholder).',
    language: 'TypeScript',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
  {
    name: 'frontend',
    description: 'Frontend experiments and reusable UI components (placeholder).',
    language: 'React',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
  {
    name: 'backend',
    description: 'API prototypes and service layers (placeholder).',
    language: 'Node.js',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
  {
    name: 'design-system',
    description: 'Design system / UI tokens (placeholder).',
    language: 'CSS',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
  {
    name: 'algorithms',
    description: 'Learning path: data structures & algorithms (placeholder).',
    language: 'TypeScript',
    stars: 0,
    updatedAt: undefined,
    htmlUrl: 'https://github.com/Harishharish011',
  },
];

// Public API (kept compatible with earlier placeholder)
export async function getGithubActivity(): Promise<unknown[]> {
  // Phase 8 uses specialized helpers instead of getGithubActivity().
  // Returning empty list keeps older imports safe.
  return [];
}

export async function getGithubProfileSafe(username: string): Promise<Partial<GithubProfileDTO>> {
  // API-ready: later replace with real fetch (server-side recommended to avoid rate limits).
  return {
    ...DEFAULT_PROFILE,
    username,
  };
}

export async function getFeaturedGithubRepos(username: string): Promise<GithubRepoDTO[]> {
  // API-ready: later replace with real repo selection logic (stars, recency, language).
  const base = DEFAULT_REPOS.map((r) => ({ ...r }));
  // Patch owner-agnostic links.
  return base.map((r) => ({ ...r, htmlUrl: `https://github.com/${username}` }));
}

export async function getGithubTopLanguagesSafe(_username: string): Promise<Array<{ name: string; percent: number }>> {
  // Placeholder language distribution.
  return [
    { name: 'TypeScript', percent: 42 },
    { name: 'JavaScript', percent: 28 },
    { name: 'HTML', percent: 12 },
    { name: 'CSS', percent: 10 },
    { name: 'Node.js', percent: 8 },
  ];
}

export async function getGithubContributionImageSafe(username: string): Promise<string | null> {
  // Placeholder strategy:
  // - If you later add an image service, return its URL here.
  // - Kept null so the graph placeholder panel is used.
  void username;
  return null;
}


