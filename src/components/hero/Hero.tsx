import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import './hero.css';

const typingPhrases = [
  'An aspiring Full Stack Developer',
  'A passionate Web Developer',
  'A Computer Engineering Student',
];

function useTypingEffect(phrases: string[]) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? '';

  useEffect(() => {
    const full = currentPhrase.length;
    const typingSpeed = 32; // natural pacing
    const deletingSpeed = 20;
    const holdMs = 850;

    let timeoutId: number | undefined;

    if (!isDeleting) {
      if (charIndex < full) {
        timeoutId = window.setTimeout(() => setCharIndex((v) => v + 1), typingSpeed);
      } else {
        timeoutId = window.setTimeout(() => setIsDeleting(true), holdMs);
      }
    } else {
      if (charIndex > 0) {
        timeoutId = window.setTimeout(() => setCharIndex((v) => v - 1), deletingSpeed);
      } else {
        setIsDeleting(false);
        setPhraseIndex((v) => (v + 1) % phrases.length);
      }
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [charIndex, currentPhrase.length, isDeleting, phraseIndex, phrases.length]);

  const text = useMemo(() => currentPhrase.slice(0, charIndex), [charIndex, currentPhrase]);

  return { text };
}

export default function Hero() {
  const { text: typedText } = useTypingEffect(typingPhrases);

  return (
    <>
      <section id="home" className="heroRoot">
        {/* Global GalaxyBackground renders behind the entire app */}
        <motion.div
          className="heroContent"
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="heroProfileWrap"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            <div className="heroProfileGlow" />
            <div className="heroProfile">
              <span className="heroProfileInitial" aria-hidden="true">
                H
              </span>
            </div>
          </motion.div>

          <motion.div
            className="heroText"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.08 } },
            }}
          >
            <motion.h1
              className="heroHeading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              HARISH
            </motion.h1>

            <div className="heroTyping">
              <span className="heroTypingLabel">FULL STACK DEVELOPER</span>
              <span className="heroTypingText" aria-live="polite">
                {typedText}
                <span className="heroTypingCaret" aria-hidden="true">
                  ▍
                </span>
              </span>
            </div>

            <p className="heroIntro">
              Building modern digital experiences with clean code, creative thinking, and a passion for
              solving real-world problems.
            </p>

            <motion.div
              className="heroCtas"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
            >
              <button
                type="button"
                className="btn btn-primary heroBtn"
                onClick={() => {
                  // Placeholder action for now (scroll target added in later phases)
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                View My Work
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Development Test Section - confirms page can scroll with Lenis */}
      <section
        style={{
          height: '100vh',
          padding: '24px',
          color: 'rgba(255,255,255,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Development Test Section
      </section>
    </>
  );
}
