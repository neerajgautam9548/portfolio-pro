import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Code, Terminal, Server, Flame } from 'lucide-react';

export default function BackgroundEffect() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Tech Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] dark:hidden [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

      {/* Floating Gradient Blobs */}
      <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-primary opacity-[0.14] dark:opacity-[0.08] blur-[120px] glow-bg" />
      <div className="absolute top-[40%] right-[5%] w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-secondary opacity-[0.14] dark:opacity-[0.08] blur-[120px] glow-bg" style={{ animationDelay: '-5s' }} />
      <div className="absolute bottom-[10%] left-[20%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-blue-900/10 dark:bg-purple-900/10 opacity-[0.1] blur-[140px] glow-bg" style={{ animationDelay: '-10s' }} />

      {/* Floating Tech Icons */}
      <div className="absolute w-full h-full inset-0 overflow-hidden">
        {/* Code Icon */}
        <motion.div
          className="absolute text-primary/10 dark:text-primary/20"
          style={{ left: '10%', top: '25%' }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Code size={40} className="filter drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
        </motion.div>

        {/* Database Icon */}
        <motion.div
          className="absolute text-secondary/10 dark:text-secondary/20"
          style={{ left: '85%', top: '15%' }}
          animate={{
            y: [0, 15, 0],
            rotate: [0, -12, 12, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Database size={48} className="filter drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
        </motion.div>

        {/* Server Icon */}
        <motion.div
          className="absolute text-primary/10 dark:text-primary/20"
          style={{ left: '12%', top: '70%' }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <Server size={44} className="filter drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
        </motion.div>

        {/* Terminal Icon */}
        <motion.div
          className="absolute text-secondary/10 dark:text-secondary/20"
          style={{ left: '88%', top: '65%' }}
          animate={{
            y: [0, 12, 0],
            rotate: [0, -8, 8, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        >
          <Terminal size={36} className="filter drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
        </motion.div>

        {/* CPU Icon */}
        <motion.div
          className="absolute text-primary/10 dark:text-primary/20"
          style={{ left: '45%', top: '85%' }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <Cpu size={52} className="filter drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
        </motion.div>

        {/* Hot/Fire Icon */}
        <motion.div
          className="absolute text-secondary/10 dark:text-secondary/20"
          style={{ left: '75%', top: '80%' }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <Flame size={40} className="filter drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
        </motion.div>
      </div>
    </div>
  );
}
