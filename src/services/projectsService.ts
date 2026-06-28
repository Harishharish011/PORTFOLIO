import type { Project as ProjectModel } from '../types/projects.js';
import { projects as staticProjects } from '../data/projects.js';

// -------------------------
// Internal mapping
// -------------------------
function normalizeProject(p: (typeof staticProjects)[number]): ProjectModel {
  return {
    id: p.id,
    slug: p.id, // slug will be replaced once we add real slug data

    title: p.title,
    shortDescription: p.shortDescription,
    fullDescription: p.fullDescription,

    technologies: p.technologies,
    category: p.category,

    githubUrl: p.githubUrl,
    liveUrl: p.liveDemoUrl,

    featured: p.featured,

    screenshots: p.galleryImages,
    thumbnail: p.thumbnailImage,
    createdAt: new Date(0).toISOString(),

    // Existing UI fields (ProjectDetails/ProjectHero)
    heroImage: p.heroImage,
    galleryImages: p.galleryImages,
    challenges: p.challenges,
    solutions: p.solutions,
    outcomes: p.outcomes,
    thumbnailImage: p.thumbnailImage,
    gradientAccent: p.gradientAccent,
    liveDemoUrl: p.liveDemoUrl,

  };
}

function getAllNormalized(): ProjectModel[] {
  return staticProjects.map(normalizeProject);
}

// -------------------------
// Service API (UI must only depend on this)
// -------------------------
export async function getProjects(): Promise<ProjectModel[]> {
  return getAllNormalized();
}

export async function getProjectBySlug(slug: string): Promise<ProjectModel | undefined> {
  return getAllNormalized().find((p) => p.slug === slug);
}

// Backward-compatible transition layer.
// Current routes are /project/:id; treat :id as a slug for now.
export async function getProjectById(id: string): Promise<ProjectModel | undefined> {
  return getProjectBySlug(id);
}


