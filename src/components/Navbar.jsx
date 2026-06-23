import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import resumeDownload from "../assets/Neeraj_Resume.pdf";

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ isLightTheme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect active section
      const scrollPos = window.scrollY + 200;
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      // Offset navbar height
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'glass-navbar py-3 shadow-lg' : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="text-2xl font-extrabold font-display bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent hover:scale-105 transition-transform"
        >
          NG
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative font-sans text-sm font-medium tracking-wide transition-colors duration-200 ${isActive
                    ? 'text-[#3B82F6]'
                    : isLightTheme
                      ? 'text-gray-600 hover:text-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#3B82F6]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA and Theme Toggle */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full border hover:bg-white/5 transition-colors cursor-none ${isLightTheme ? 'border-gray-300 text-gray-800' : 'border-white/10 text-white'
              }`}
            aria-label="Toggle Theme"
          >
            {isLightTheme ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <a
            href={resumeDownload}
                download="Neeraj_Gautam_Resume.pdf"
            // onClick={(e) => handleLinkClick(e, '#contact')}
            className="flex items-center space-x-2 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-full hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.04] active:scale-[0.98] transition-all"
          >
            <Download size={14} />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center space-x-3">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full border transition-colors ${isLightTheme ? 'border-gray-300 text-gray-800' : 'border-white/10 text-white'
              }`}
            aria-label="Toggle Theme"
          >
            {isLightTheme ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg transition-colors ${isLightTheme ? 'text-gray-800 hover:bg-gray-200' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`lg:hidden border-t backdrop-blur-xl ${isLightTheme
                ? 'border-gray-200 bg-gray-50/95 text-gray-800'
                : 'border-white/5 bg-[#0A0A0A]/95 text-white'
              }`}
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-lg font-medium py-2 transition-colors ${isActive
                        ? 'text-[#3B82F6] border-l-2 border-[#3B82F6] pl-3'
                        : isLightTheme ? 'text-gray-600 pl-0' : 'text-gray-400 pl-0'
                      }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              {/* <a
                href="/public/Neeraj_Resume.pdf"
                onClick={(e) => handleLinkClick(e, '#contact')}
                download="Neeraj_Resume.pdf"

                className="flex items-center justify-center space-x-2 w-full py-3 text-center text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-xl hover:shadow-lg transition-all"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a> */}  
              <a
                href={resumeDownload}
                download="Neeraj_Gautam_Resume.pdf"
                className="flex items-center justify-center space-x-2 w-full py-3 text-center text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] rounded-xl hover:shadow-lg transition-all"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
