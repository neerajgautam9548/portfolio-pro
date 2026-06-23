import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Award, CheckCircle } from 'lucide-react';

const experiences = [
  {
    role: 'Web Development Intern',
    company: 'YHills',
    type: 'Internship',
    duration: 'June 2024 - August 2024',
    icon: <Briefcase size={20} className="text-primary" />,
    color: 'from-primary to-[#6366F1]',
    details: [
      'Developed responsive web applications adhering to mobile-first UI strategies.',
      'Built modular, reusable UI components in React.js, reducing redundant code.',
      'Improved performance and user experience by optimizing media assets and routing.',
      'Worked on real-world projects, participating in design reviews and testing.'
    ],
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git']
  },
  {
    role: 'SIH Internal Finalist & Hackathon Competitor',
    company: 'Smart India Hackathon / VisionX',
    type: 'Milestone',
    duration: 'September 2024 - Present',
    icon: <Award size={20} className="text-secondary" />,
    color: 'from-secondary to-pink-500',
    details: [
      'Secured 8th Rank in VisionX Hackathon for AI integration projects.',
      'Selected as internal finalist for Smart India Hackathon (SIH) representing university team.',
      'Designed end-to-end full stack architecture for social and healthcare solutions.'
    ],
    tags: ['Next.js', 'System Design', 'AI Integration', 'MongoDB', 'PostgreSQL']
  }
];

export default function Experience({ isLightTheme }) {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold font-display"
          >
            Professional{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Timeline
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 dark:bg-white/5 light:bg-black/5 md:-translate-x-1/2" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Bullet Node */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#0A0A0A] dark:bg-[#0A0A0A] light:bg-[#F3F4F6] border-2 border-primary -translate-x-1/2 flex items-center justify-center z-10 shadow-lg shadow-primary/20">
                    <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse" />
                  </div>

                  {/* Left spacer / right content box */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0" />

                  {/* Card Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0 ${
                      isEven ? 'md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <div className="p-6 rounded-2xl glass-card border border-white/5 relative hover:scale-[1.01] transition-transform glow-border">
                      {/* Timeline Card Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-4 mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-black/5">
                            {exp.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold font-display leading-tight">{exp.role}</h3>
                            <p className="text-xs text-primary font-semibold">{exp.company}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-muted-dark dark:text-muted-dark light:text-muted-light font-medium">
                          <Calendar size={12} className="text-secondary" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>

                      {/* Detail points */}
                      <ul className="space-y-2.5 text-sm text-left mb-6">
                        {exp.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start space-x-2">
                            <CheckCircle size={14} className="text-[#10B981] mt-1 shrink-0" />
                            <span className={isLightTheme ? 'text-gray-600' : 'text-gray-400'}>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5 justify-start">
                        {exp.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/5 dark:border-white/5 light:border-black/5 text-gray-300 dark:text-gray-300 light:text-gray-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
