import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Server, Database, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Globe className="text-primary" size={20} />,
    skills: [
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'JavaScript', level: 92 },
      { name: 'TypeScript', level: 80 },
      { name: 'HTML & CSS', level: 95 },
      { name: 'Tailwind CSS', level: 90 }
    ]
  },
  {
    title: 'Backend Engineering',
    icon: <Server className="text-secondary" size={20} />,
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT Authentication', level: 85 }
    ]
  },
  {
    title: 'Databases & ORMs',
    icon: <Database className="text-[#10B981]" size={20} />,
    skills: [
      { name: 'MongoDB', level: 86 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Prisma ORM', level: 85 }
    ]
  },
  {
    title: 'AI & Developer Tools',
    icon: <Cpu className="text-orange-500" size={20} />,
    skills: [
      { name: 'Gemini API', level: 85 },
      { name: 'Pinecone Vector DB', level: 75 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Docker', level: 70 }
    ]
  }
];

function SkillBar({ name, level, isLightTheme }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-1.5 w-full">
      <div className="flex justify-between text-xs font-semibold">
        <span className={isLightTheme ? 'text-gray-700' : 'text-gray-300'}>{name}</span>
        <span className="text-primary">{level}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
        >
          <div className="absolute top-0 right-0 h-full w-2 bg-white/30 blur-[1px]" />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills({ isLightTheme }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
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
            Technical{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Card Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col space-y-6 glow-border hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3.5 border-b border-white/5 pb-4">
                <div className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-black/5">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold font-display tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Category Skill List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {category.skills.map((skill, sIdx) => (
                  <SkillBar
                    key={sIdx}
                    name={skill.name}
                    level={skill.level}
                    isLightTheme={isLightTheme}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
