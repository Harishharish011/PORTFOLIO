import { MotionWrapper } from '../animations/MotionWrapper.js';
import { Container } from '../ui/Container.js';
import { SectionTitle } from '../ui/SectionTitle.js';
import { skills, type Skill } from '../../data/skills.js';

import './skills.css';
import { SkillCard } from './SkillCard.js';

export function SkillsSection() {
  return (
    <section id="skills" className="bbSkills">
      <Container>
        <div className="bbSkillsInner">
          <div className="bbSkillsBgText" aria-hidden="true">
            SKILLS
          </div>

          <MotionWrapper
            className="bbSkillsIntro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.05 }}
          >
            Building scalable digital experiences with modern technologies and a passion for clean, maintainable code.
          </MotionWrapper>

          <div className="bbSkillsGrid" role="list" aria-label="Technical skills">
            {(skills as Skill[]).map((skill) => (
              <div key={skill.id} role="listitem" style={{ gridColumn: undefined }}>
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
