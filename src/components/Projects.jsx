import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Layers } from 'lucide-react';

const projects = [
  {
    title: 'NKART AI – AI-Powered E-Commerce Platform',
    description: 'An intelligent e-commerce solution built using the MERN Stack, featuring AI-driven product recommendations, secure OTP authentication, role-based access control, Razorpay payment processing, and a comprehensive admin dashboard for product and inventory management.',
    image: '/code_fox.png',
    categories: ['AI', 'Backend'],
    tech: ['GitHub Webhooks', 'Gemini Embeddings', 'Pinecone', 'PostgreSQL', 'Node.js'],
    github: 'https://github.com/neerajgautam9548/Nkart-Digital-Commerce',
    live: 'https://neerajbazarstore.vercel.app'
  },
  {
    title: 'MedSpace – Smart Healthcare & Hospital Discovery Platform',
    description: 'Developed a MERN-based healthcare solution that streamlines hospital discovery, doctor appointment scheduling, and healthcare management through geolocation services, interactive maps, secure authentication, and an intuitive user experience.',
    image: '/med_space.png',
    categories: ['MERN'],
    tech: ['MERN Stack', 'Authentication', 'Location Search', 'Interactive Maps'],
    github: 'https://github.com/neerajgautam9548/MedSpace-Healthcare-Platform',
    live: 'https://medspace-alpha.vercel.app'
  },
  {
    title: 'Food Delivery Microservices Platform',
    description: 'A highly scalable food ordering application partitioned into isolated microservices communicating via RabbitMQ message queues with secure JWT sessions.',
    image: '/food_delivery.png',
    categories: ['Backend', 'MERN'],
    tech: ['Node.js', 'RabbitMQ', 'JWT', 'MongoDB', 'Express.js'],
    github: 'https://github.com',
    live: 'https://demo.com'
  }
];

const filters = ['All', 'MERN', 'AI', 'Backend'];

export default function Projects({ isLightTheme }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold font-display"
          >
            Featured{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="p-1 rounded-full bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/5 dark:border-white/5 light:border-black/5 flex items-center space-x-1">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full cursor-none transition-colors duration-300 ${
                    isActive 
                      ? 'text-white' 
                      : isLightTheme ? 'text-gray-600 hover:text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{filter}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterBg"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl glass-card border border-white/5 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all glow-border"
              >
                {/* Project Image Panel */}
                <div className="relative overflow-hidden aspect-video border-b border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Glowing mask overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-40" />
                </div>

                {/* Card Content details */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-3 text-left">
                    <h3 className="text-xl font-bold font-display leading-snug group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}>
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 justify-start">
                      {project.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider rounded bg-white/5 dark:bg-white/5 light:bg-black/5 text-gray-300 dark:text-gray-300 light:text-gray-600 border border-white/5"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-gray-400 hover:text-white dark:hover:text-white light:text-gray-600 light:hover:text-black cursor-none transition-colors"
                      >
                        <Github size={15} />
                        <span>Source Code</span>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1.5 text-xs font-semibold text-primary hover:text-primary/80 cursor-none transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
