import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, Code2 } from 'lucide-react';
import resumeDownload from "../assets/Neeraj_Resume.pdf";


const titles = [
  'Building Scalable Applications',
  'AI-Powered Solutions',
  'Modern Web Experiences',
];

export default function Hero({ isLightTheme }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter loop logic
  useEffect(() => {
    if (subIndex === titles[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 75);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Cursor blink logic
  useEffect(() => {
    const cursorBlink = setInterval(() => {
      setBlink((prev) => !prev);
    }, 550);
    return () => clearInterval(cursorBlink);
  }, []);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column info */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 w-fit"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-bold tracking-wider uppercase text-primary">
              Open to Software Roles
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-tight"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary via-[#6366F1] to-secondary bg-clip-text text-transparent">
                Neeraj Gautam
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-lg sm:text-2xl font-semibold flex flex-wrap items-center min-h-[36px] ${
                isLightTheme ? 'text-gray-700' : 'text-gray-300'
              }`}
            >
              <span className={`mr-2 ${isLightTheme ? 'text-gray-500' : 'text-gray-500'}`}>I am focused on</span>
              <span className="text-primary font-mono">
                {`${titles[index].substring(0, subIndex)}`}
                <span className={`inline-block w-[3px] h-[20px] bg-primary ml-1 transition-opacity ${blink ? 'opacity-100' : 'opacity-0'}`}></span>
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={`text-base sm:text-lg max-w-xl font-normal leading-relaxed ${
                isLightTheme ? 'text-gray-600' : 'text-gray-400'
              }`}
            >
              I build scalable web applications, AI-powered solutions, and modern digital experiences. Aspiring Software Engineer specializing in full-stack architectures and systems problem-solving.
            </motion.p>
          </div>

          {/* Social Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center space-x-4"
          >
            <a
              href="https://github.com/neerajgautam9548"
              target="_blank"
              rel="noreferrer"
              className={`p-3 rounded-full border cursor-none transition-all hover:bg-primary/10 hover:border-primary ${
                isLightTheme ? 'border-gray-200 text-gray-500 hover:text-black' : 'border-white/10 text-gray-400 hover:text-white'
              }`}
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/neeraj-gautam-b23935324/"
              target="_blank"
              rel="noreferrer"
              className={`p-3 rounded-full border cursor-none transition-all hover:bg-primary/10 hover:border-primary ${
                isLightTheme ? 'border-gray-200 text-gray-500 hover:text-[#0077B5]' : 'border-white/10 text-gray-400 hover:text-white'
              }`}
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://leetcode.com/u/Neerajgautam123/"
              target="_blank"
              rel="noreferrer"
              className={`p-3 rounded-full border cursor-none transition-all hover:bg-primary/10 hover:border-primary ${
                isLightTheme ? 'border-gray-200 text-gray-500 hover:text-orange-500' : 'border-white/10 text-gray-400 hover:text-white'
              }`}
              title="LeetCode"
            >
              <Code2 size={20} />
            </a>
            <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=neerajgautam9548@gmail.com"
              // href="neerajgautam9548@gmail.com"
              target="_blank"
              className={`p-3 rounded-full border cursor-none transition-all hover:bg-primary/10 hover:border-primary ${
                isLightTheme ? 'border-gray-200 text-gray-500 hover:text-primary' : 'border-white/10 text-gray-400 hover:text-white'
              }`}
              title="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="flex items-center space-x-2 px-6 py-3 font-semibold text-white bg-primary hover:bg-primary/95 rounded-xl hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-none"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="flex items-center space-x-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-xl hover:shadow-lg hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-none"
            >
              <span>Contact Me</span>
            </a>

            <a
              // href="#contact"
              // onClick={(e) => handleScrollTo(e, 'contact')}

              href={resumeDownload}
              download="Neeraj_Gautam_Resume.pdf"
              className={`flex items-center space-x-2 px-6 py-3 font-semibold border rounded-xl transition-all cursor-none hover:bg-white/5 ${
                isLightTheme 
                  ? 'border-gray-300 text-gray-700 hover:bg-gray-100' 
                  : 'border-white/10 text-white hover:bg-white/5'
              }`}
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right column: syntax panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center w-full relative"
        >
          <div className="relative w-full max-w-md aspect-[4/3.1] glass-card rounded-2xl overflow-hidden shadow-2xl p-[1px] transition-shadow">
            {/* Editor Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 dark:bg-white/5 light:bg-gray-100/50 border-b border-white/5 dark:border-white/5 light:border-gray-200">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80 block"></span>
              </div>
              <div className="flex items-center space-x-1 text-[11px] font-mono text-gray-400 dark:text-gray-400 light:text-gray-500 font-medium">
                <Terminal size={11} className="text-primary" />
                <span>neeraj_developer.js</span>
              </div>
              <div className="w-10"></div>
            </div>

            {/* Code Body */}
            <div className="p-6 font-mono text-xs text-left overflow-y-auto space-y-2 leading-relaxed h-[calc(100%-44px)] select-none">
              <div>
                <span className="text-[#F43F5E] dark:text-[#F43F5E]">const</span>{' '}
                <span className="text-[#3B82F6] dark:text-[#39BDF8]">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">name:</span>{' '}
                <span className="text-yellow-500 dark:text-[#EAB308]">"Neeraj Gautam"</span>,
              </div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">role:</span>{' '}
                <span className="text-yellow-500 dark:text-[#EAB308]">"Full Stack Engineer"</span>,
              </div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">location:</span>{' '}
                <span className="text-yellow-500 dark:text-[#EAB308]">"GLA University, Mathura"</span>,
              </div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">specialities:</span> [
              </div>
              <div className="pl-8">
                <span className="text-green-500 dark:text-[#10B981]">"MERN Stack"</span>,{' '}
                <span className="text-green-500 dark:text-[#10B981]">"Next.js"</span>,{' '}
                <span className="text-green-500 dark:text-[#10B981]">"AI-APIs"</span>
              </div>
              <div className="pl-4">],</div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">solvedDSA:</span>{' '}
                <span className="text-orange-500 dark:text-[#F97316]">700</span>,
              </div>
              <div className="pl-4">
                <span className="text-gray-400 dark:text-gray-400">hackathons:</span>{' '}
                <span className="text-orange-500 dark:text-[#F97316]">3</span>
              </div>
              <div>&#125;;</div>
              
              <div className="pt-2">
                <span className="text-[#F43F5E] dark:text-[#F43F5E]">if</span> (developer.solvedDSA &gt;{' '}
                <span className="text-orange-500 dark:text-[#F97316]">500</span>) &#123;
              </div>
              <div className="pl-4 text-gray-500 dark:text-gray-400">
                <span className="text-[#3B82F6] dark:text-[#39BDF8]">console</span>.
                <span className="text-yellow-500 dark:text-[#EAB308]">log</span>(
                <span className="text-green-500 dark:text-[#10B981]">"Ready to engineer scalable systems!"</span>
                );
              </div>
              <div>&#125;</div>
            </div>
          </div>

          {/* Decorative glowing back blobs */}
          <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 rounded-full bg-secondary opacity-30 blur-2xl"></div>
          <div className="absolute -z-10 -top-6 -left-6 w-32 h-32 rounded-full bg-primary opacity-25 blur-2xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
