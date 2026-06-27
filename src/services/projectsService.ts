import type { Project } from '../data/projects.js';

export async function getProjects(): Promise<Project[]> {
  // Future: call Projects API.
  // Phase 2: keep unimplemented to ensure zero UI/behavior changes.
  return Promise.reject(new Error('Projects service not implemented yet.')); 
}

export async function getProjectById(_id: string): Promise<Project | undefined> {

  // Future: call Projects API.
  return Promise.reject(new Error('Project-by-id service not implemented yet.'));
}

