import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code2, Award, ExternalLink, Calendar } from 'lucide-react';

// Help generate a mock github calendar
const contributionGrid = Array.from({ length: 42 }, () => {
  const intensities = ['bg-emerald-500/5', 'bg-emerald-500/20', 'bg-emerald-500/40', 'bg-emerald-500/70', 'bg-emerald-500/90'];
  // Pick random intensity biased towards lower ones for realistic look
  const index = Math.floor(Math.random() * Math.random() * 5);
  return intensities[index];
});

export default function CodingProfiles({ isLightTheme }) {
  return (
    <section id="profiles" className="py-24 relative overflow-hidden">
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
            Coding{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Profiles
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between space-y-6 glow-border text-left"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-extrabold font-display text-lg">LeetCode</h3>
                    <p className="text-xs text-muted-dark dark:text-muted-dark light:text-muted-light">@Neerajgautam123</p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/Neerajgautam123/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-white/10 dark:border-white/10 light:border-black/10 hover:bg-white/5 cursor-none text-gray-400 hover:text-white dark:hover:text-white light:text-gray-600 transition-colors"
                >
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Contest details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Solved Problems</p>
                  <p className="text-2xl font-extrabold text-orange-500 mt-1">400+</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Contest Rating</p>
                  <p className="text-2xl font-extrabold text-[#8B5CF6] mt-1">1600+</p>
                </div>
              </div>

              {/* Progress split */}
              <div className="space-y-3.5 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Problem Breakdown</h4>
                
                {/* Easy */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-emerald-500">Easy</span>
                    <span className="text-gray-400">140/951</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[100%]" />
                  </div>
                </div>

                {/* Medium */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-yellow-500">Medium</span>
                    <span className="text-gray-400">240/2074</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 w-[95%]" />
                  </div>
                </div>

                {/* Hard */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-red-500">Hard</span>
                    <span className="text-gray-400">25/947</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[70%]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* GeeksforGeeks Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between space-y-6 glow-border text-left"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Award size={24} />
                  </div>
                  <div>
                    <h3 className="font-extrabold font-display text-lg">GeeksforGeeks</h3>
                    <p className="text-xs text-muted-dark dark:text-muted-dark light:text-muted-light">@neerajgau7hdt</p>
                  </div>
                </div>
                <a
                  href="https://www.geeksforgeeks.org/profile/neerajgau7hdt?tab=activity"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-white/10 dark:border-white/10 light:border-black/10 hover:bg-white/5 cursor-none text-gray-400 hover:text-white dark:hover:text-white light:text-gray-600 transition-colors"
                >
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Statistics details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Solved Problems</p>
                  <p className="text-2xl font-extrabold text-[#10B981] mt-1">200+</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Coding Score</p>
                  <p className="text-2xl font-extrabold text-blue-500 mt-1">750+</p>
                </div>
              </div>

              {/* Achievement badges */}
              <div className="pt-2 space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Institutional Rank</h4>
                <div className="p-4 rounded-xl bg-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Top 50 Rank</p>
                    <p className={`text-[10px] ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>Among University peers</p>
                  </div>
                  <Award size={32} className="text-[#10B981] opacity-80" />
                </div>
                <div className="p-3.5 rounded-xl border border-dashed border-white/10 text-xs leading-relaxed text-gray-400">
                  Maintained consistent practice cycles focusing on string processing, matrix, and tree traversal algorithms.
                </div>
              </div>
            </div>
          </motion.div>

          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between space-y-6 glow-border text-left"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-black/5">
                    <Github size={24} />
                  </div>
                  <div>
                    <h3 className="font-extrabold font-display text-lg">GitHub</h3>
                    <p className="text-xs text-muted-dark dark:text-muted-dark light:text-muted-light">@neerajgautam9548</p>
                  </div>
                </div>
                <a
                  href="https://github.com/neerajgautam9548"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-white/10 dark:border-white/10 light:border-black/10 hover:bg-white/5 cursor-none text-gray-400 hover:text-white dark:hover:text-white light:text-gray-600 transition-colors"
                >
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Statistics details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Repositories</p>
                  <p className="text-2xl font-extrabold text-primary mt-1">50+</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Contributions</p>
                  <p className="text-2xl font-extrabold text-secondary mt-1">100+</p>
                </div>
              </div>

              {/* GitHub Contribution Grid Graphic */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-gray-400">
                  <span className="uppercase tracking-wider">Contribution Chart</span>
                  <span className="flex items-center space-x-1.5 text-[10px] text-emerald-400 font-medium">
                    <Calendar size={11} />
                    <span>Active 2026</span>
                  </span>
                </div>

                <div className="grid grid-flow-col grid-rows-6 gap-1 w-full aspect-[4/1.2] p-2 bg-[#0A0A0A] rounded-xl border border-white/5">
                  {contributionGrid.map((colorClass, blockIdx) => (
                    <div
                      key={blockIdx}
                      className={`w-full h-full rounded-sm ${colorClass} hover:ring-[1px] hover:ring-white/20 transition-all`}
                    />
                  ))}
                </div>

                <div className="flex justify-between items-center text-[10px] text-gray-500 font-medium">
                  <span>Less</span>
                  <div className="flex space-x-1">
                    <div className="w-2.5 h-2.5 rounded bg-emerald-500/5" />
                    <div className="w-2.5 h-2.5 rounded bg-emerald-500/20" />
                    <div className="w-2.5 h-2.5 rounded bg-emerald-500/40" />
                    <div className="w-2.5 h-2.5 rounded bg-emerald-500/70" />
                    <div className="w-2.5 h-2.5 rounded bg-emerald-500/90" />
                  </div>
                  <span>More</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
