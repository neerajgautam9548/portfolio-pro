import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Target, Award, Code, Briefcase, GraduationCap } from 'lucide-react';

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) return;

    const duration = 1800; // Total duration in ms
    const startTime = performance.now();

    const animateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const current = Math.floor(easeProgress * end);
      
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About({ isLightTheme }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const stats = [
    { label: 'DSA Problems Solved', value: '700', suffix: '+', icon: <Code className="text-primary" size={24} /> },
    { label: 'Projects Built', value: '10', suffix: '+', icon: <Briefcase className="text-secondary" size={24} /> },
    { label: 'Hackathons Attended', value: '3', suffix: '+', icon: <Award className="text-[#10B981]" size={24} /> },
    { label: 'Internships Completed', value: '1', suffix: '', icon: <GraduationCap className="text-orange-500" size={24} /> }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
            About{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Summary Details */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display">Engineering impactful, scalable software.</h3>
              <p className={`text-base leading-relaxed ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}>
                I am Neeraj Gautam, a Software Engineering student with a strong passion for building scalable full-stack applications, optimizing system performance, and integrating modern AI-powered solutions. I have a solid understanding of Data Structures & Algorithms, object-oriented programming, and advanced Java concepts, including multithreading, collections, exception handling, JDBC, and design patterns.
              </p>
              <p className={`text-base leading-relaxed ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}>
                My enthusiasm for solving algorithmic challenges has strengthened my analytical thinking, problem-solving abilities, and commitment to writing clean, maintainable code. I enjoy developing robust software solutions that address real-world business problems, whether it's designing responsive user interfaces, building microservices-based architectures, or implementing efficient backend systems. I am driven by continuous learning and strive to deliver high-quality, user-centric applications that create meaningful impact.
              </p>
            </div>

            {/* Quick Cards: Education and Goal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl glass-card border border-white/5 flex flex-col space-y-3">
                <div className="flex items-center space-x-3 text-primary">
                  <BookOpen size={20} />
                  <h4 className="font-bold font-display text-sm uppercase tracking-wider">Education</h4>
                </div>
                <div className="text-sm">
                  <p className="font-bold">B.Tech in Computer Science</p>
                  <p className={`text-xs ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>GLA University, Mathura</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-white/5 flex flex-col space-y-3">
                <div className="flex items-center space-x-3 text-secondary">
                  <Target size={20} />
                  <h4 className="font-bold font-display text-sm uppercase tracking-wider">Career Focus</h4>
                </div>
                <p className={`text-xs leading-relaxed ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                  Full Stack Development, Data Structures & Algorithms, and AI integration inside modern distributed applications.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Animated Stats Cards Grid */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-card flex flex-col items-center justify-center text-center space-y-3 hover:scale-[1.03] transition-transform glow-border"
              >
                <div className="p-3 rounded-full bg-white/5 dark:bg-white/5 light:bg-black/5">
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-display">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className={`text-xs font-semibold uppercase tracking-wider ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
