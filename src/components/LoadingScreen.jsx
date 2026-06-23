import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [text, setText] = useState('');
  const fullText = "Initializing Neeraj's Portfolio...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 45);

    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <div className="relative flex flex-col items-center space-y-6">
        {/* Animated NG Logo wrapper */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary p-[2px] shadow-lg shadow-purple-500/20"
        >
          <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
            <span className="text-3xl font-extrabold font-display bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              NG
            </span>
          </div>
        </motion.div>

        {/* Progress track */}
        <div className="w-56 h-[3px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>

        {/* Terminal Loading Text */}
        <div className="h-6 font-mono text-xs text-muted-dark font-medium tracking-wider">
          <span className="typing-cursor text-[#3B82F6]">{text}</span>
        </div>
      </div>
    </motion.div>
  );
}
