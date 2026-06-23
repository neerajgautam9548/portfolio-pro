import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ isLightTheme }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 dark:border-white/5 light:border-gray-200 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">

        {/* Author + Credits */}
        <div className="text-center sm:text-left space-y-1.5">
          <p className="text-sm font-semibold font-display">
            Neeraj Gautam &copy; {currentYear}
          </p>
          <p className="text-xs text-muted-dark dark:text-muted-dark light:text-muted-light font-medium">
            Designed & Engineered with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        {/* Social Hooks */}
        <div className="flex items-center space-x-5">
          <a
            href="https://github.com/neerajgautam9548"
            target="_blank"
            rel="noreferrer"
            className={`text-gray-400 hover:text-[#3B82F6] dark:hover:text-white light:text-gray-600 light:hover:text-black cursor-none transition-colors`}
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/neeraj-gautam-b23935324/"
            target="_blank"
            rel="noreferrer"
            className={`text-gray-400 hover:text-[#3B82F6] dark:hover:text-white light:text-gray-600 light:hover:text-[#0077B5] cursor-none transition-colors`}
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=neerajgautam9548@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#3B82F6] dark:hover:text-white light:text-gray-600 light:hover:text-[#3B82F6]"
            title="Email"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
