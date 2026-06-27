import { motion } from 'framer-motion';
import './about.css';

export function About() {
  return (
    <section id="about" className="bbAbout">
      {/* Oversized background typography */}
      <div className="bbAboutBgText" aria-hidden="true">
        ABOUT
      </div>

      <div className="bbAboutInner">
        <motion.div
          className="bbAboutLeft"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px 0px -40px 0px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="bbAboutHeading">Hi, I’m Harish.</h2>

          <p className="bbAboutSub">
            Computer Engineering Student • Full Stack Development Interest • Web Development
            Passion • Building Modern Digital Experiences
          </p>

          <div className="bbAboutMeta">
            <div className="bbAboutMetaRow">
              <span className="bbAboutDot" aria-hidden="true" />
              <span>Focused on clean, scalable UI & application architecture.</span>
            </div>
            <div className="bbAboutMetaRow">
              <span className="bbAboutDot" aria-hidden="true" />
              <span>Interested in experiences that feel premium, fast, and intuitive.</span>
            </div>
          </div>

          <motion.div
            className="bbAboutCtaWrap"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          >
            <button
              type="button"
              className="btn btn-primary bbResumeBtn"
              onClick={() => {
                // Placeholder functionality for later phase
              }}
            >
              Download Resume
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="bbAboutRight glass-panel bbAboutVisual"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px 0px -40px 0px' }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Placeholder visual (no stock imagery) */}
          <div className="bbAboutVisualInner">
            <div className="bbAboutVisualGlow" aria-hidden="true" />
            <div className="bbAboutVisualFrame" aria-hidden="true" />
            <div className="bbAboutVisualLabel">Developer Workspace Placeholder</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
