import React, { useEffect } from 'react';
import { HeroSection, Navbar } from './components/Hero';
import { MarqueeSection } from './components/Marquee';
import { AboutSection } from './components/About';
import { PersonalInfoSection } from './components/PersonalInfo';
import { ServicesSection } from './components/Services';
import { ProjectsSection } from './components/Projects';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Smooth scroll setup
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href')?.slice(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }, []);

  return (
    <main className="relative overflow-x-clip min-h-screen bg-dark">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white/40 origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <PersonalInfoSection />
      <ServicesSection />
      <ProjectsSection />

      {/* Footer */}
      <footer className="py-8 text-center text-white/40 text-sm">
        <p>© {new Date().getFullYear()} Yang Jing. All rights reserved.</p>
      </footer>
    </main>
  );
}