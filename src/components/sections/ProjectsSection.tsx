import { MotionWrapper } from '../animations/MotionWrapper.js';
import { Container } from '../ui/Container.js';

import { useEffect, useMemo, useState } from 'react';

import { ProjectCard } from './ProjectCard.js';
import './projects.css';

import { getProjects } from '../../services/projectsService.js';
import type { Project } from '../../types/projects.js';

export function ProjectsSection() {

  const [projects, setProjects] = useState<Project[]>([]);


  useEffect(() => {
    let mounted = true;
    getProjects().then((data) => {
      if (!mounted) return;
      setProjects(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects],
  );

  return (
    <section id="projects" className="bbProjects">
      <Container>
        <div className="bbProjectsInner">


          <MotionWrapper
            className="bbProjectsHeader"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="bbProjectsEyebrow">FEATURED WORK</div>
            <h2 className="bbProjectsHeading">Selected Projects &amp; Case Studies</h2>
            <p className="bbProjectsSupporting">
              A curated collection of projects focused on full‑stack development, UI
              engineering, and modern web experiences.
            </p>
          </MotionWrapper>

          <div className="bbProjectsList">
            {featuredProjects.map((project: Project, idx: number) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>

          <div className="bbProjectsSpacer" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}

