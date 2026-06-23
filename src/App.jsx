import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

// Import components
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Set up scroll progress line
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Handle dark/light theme switching
  const toggleTheme = () => {
    setIsLightTheme((prev) => !prev);
    const root = document.documentElement;
    const body = document.body;
    if (root.classList.contains('light')) {
      root.classList.remove('light');
      body.classList.remove('light');
      body.classList.add('bg-background-dark', 'text-text-dark');
      body.classList.remove('bg-background-light', 'text-text-light');
    } else {
      root.classList.add('light');
      body.classList.add('light');
      body.classList.add('bg-background-light', 'text-text-light');
      body.classList.remove('bg-background-dark', 'text-text-dark');
    }
  };

  // Back-to-top button appearance trigger
  useEffect(() => {
    const handleScrollVisibility = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Loading Intro Animation Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen transition-colors duration-300">
          
          {/* Scroll progress bar */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-[#6366F1] to-secondary origin-[0%] z-50"
          />

          {/* Dynamic Interactive Cursor (Desktop-only) */}
          <CustomCursor />

          {/* Interactive cyber particles/gradient overlay background */}
          <BackgroundEffect />

          {/* Sticky glass-blur navbar */}
          <Navbar isLightTheme={isLightTheme} toggleTheme={toggleTheme} />

          {/* App Core Sections */}
          <main className="relative z-10 w-full overflow-hidden">
            <Hero isLightTheme={isLightTheme} />
            <About isLightTheme={isLightTheme} />
            <Skills isLightTheme={isLightTheme} />
            <Experience isLightTheme={isLightTheme} />
            <Projects isLightTheme={isLightTheme} />
            <Achievements isLightTheme={isLightTheme} />
            <CodingProfiles isLightTheme={isLightTheme} />
            <Contact isLightTheme={isLightTheme} />
          </main>

          {/* Footer bar */}
          <Footer isLightTheme={isLightTheme} />

          {/* Scroll Back To Top Button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={handleScrollToTop}
                className="fixed bottom-6 right-6 p-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 z-30 cursor-none hover:scale-105 active:scale-95 transition-transform"
                aria-label="Back to Top"
              >
                <ArrowUp size={20} />
              </motion.button>
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}
