import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Container } from '../components/ui/Container.js';
import { Button } from '../components/ui/Button.js';
import { SectionTitle } from '../components/ui/SectionTitle.js';
import { MotionWrapper } from '../components/animations/MotionWrapper.js';

import { getProjectBySlug } from '../services/projectsService.js';

import { ProjectHero } from '../components/project/ProjectHero.js';
import { TechnologyBadge } from '../components/project/TechnologyBadge.js';
import { GalleryGrid } from '../components/project/GalleryGrid.js';
import { ChallengeSolution } from '../components/project/ChallengeSolution.js';

import './project-details.css';

export function ProjectDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const project = useMemo(() => {
    if (!id) return undefined;
    // Current route is /project/:id; treat it as slug for now.
    return getProjectBySlug(id) as any;
  }, [id]);

  const handleBackToProjects = () => {
    navigate('/');
    // Best-effort scroll restoration for Lenis/GSAP-free state.
    setTimeout(() => {
      const el = document.getElementById('projects');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  if (!project) {
    return (
      <div className="bbProjectDetailsFallback">
        <Container>
          <MotionWrapper className="bbProjectDetailsFallbackCard">
            <h2 className="bbProjectDetailsFallbackTitle">Project not found</h2>
            <p className="bbProjectDetailsFallbackText">
              The case study could not be loaded.
            </p>
            <div className="bbProjectDetailsFallbackActions">
              <Button variant="primary" onClick={handleBackToProjects}>
                Back to Projects
              </Button>
            </div>
          </MotionWrapper>
        </Container>
      </div>
    );
  }

  return (
    <main className="bbProjectDetailsRoot">
      <section className="bbProjectDetailsSection">
        <ProjectHero project={project} />

        <div className="bbProjectDetailsBgWord" aria-hidden="true">
          CASE STUDY
        </div>

        <Container>
          <div className="bbProjectDetailsContent">
            <MotionWrapper className="bbProjectDetailsBlock">
              <SectionTitle>Overview</SectionTitle>
              <div className="bbProjectDetailsOverview">
                <p className="bbProjectDetailsLead">{project.fullDescription}</p>
              </div>
            </MotionWrapper>

            <MotionWrapper className="bbProjectDetailsBlock">
              <SectionTitle>Technologies Used</SectionTitle>
              <div className="bbProjectDetailsBadges">
                {project.technologies.map((t) => (
                  <TechnologyBadge key={t} label={t} />
                ))}
              </div>
            </MotionWrapper>

            <MotionWrapper className="bbProjectDetailsBlock">
              <SectionTitle>Challenges &amp; Solutions</SectionTitle>
              <ChallengeSolution
                challenges={project.challenges}
                solutions={project.solutions}
              />
            </MotionWrapper>

            <MotionWrapper className="bbProjectDetailsBlock">
              <SectionTitle>Gallery / Screenshots</SectionTitle>
              <GalleryGrid images={project.galleryImages} />
            </MotionWrapper>

            <MotionWrapper className="bbProjectDetailsBlock">
              <SectionTitle>Outcome / Results</SectionTitle>
              <div className="bbProjectDetailsOutcomes">
                {project.outcomes.map((o, idx) => (
                  <p key={idx} className="bbProjectDetailsOutcomeLine">
                    {o}
                  </p>
                ))}
              </div>
            </MotionWrapper>

            <MotionWrapper className="bbProjectDetailsBlock">
              <div className="bbProjectDetailsActions">
                <Button variant="primary" className="bbProjectDetailsActionBtn">
                  Live Demo
                </Button>
                <Button variant="secondary" className="bbProjectDetailsActionBtn">
                  GitHub Repository
                </Button>
                <Button
                  variant="ghost"
                  className="bbProjectDetailsBackBtn"
                  onClick={handleBackToProjects}
                >
                  Back to Projects
                </Button>
              </div>
            </MotionWrapper>
          </div>
        </Container>
      </section>
    </main>
  );
}

