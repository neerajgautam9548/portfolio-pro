import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2 } from 'lucide-react';


export default function Contact({ isLightTheme }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    // Simulate sending message
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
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
            Get In{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h2>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Column 1: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display leading-tight">Let's discuss your next project.</h3>
              <p className={`text-base leading-relaxed ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}>
                Have a job opportunity, a project idea, or just want to connect? Drop a message and I will reply as soon as possible.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Email Me</p>
                  <a href="mailto:neerajgautam@example.com" className="text-sm font-semibold hover:underline">
                    neerajgautam9548@gmail.com
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">LinkedIn Connect</p>
                  <a href="https://www.linkedin.com/in/neeraj-gautam-b23935324/" target="_blank" rel="noreferrer" className="text-sm font-semibold hover:underline">
                    https://www.linkedin.com/in/neeraj-gautam-b23935324/
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-lg bg-[#10B981]/10 text-[#10B981]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Location</p>
                  <p className="text-sm font-semibold">9,d janakpuri maholi road, Mathura</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl glass-card border border-white/5 space-y-5 flex flex-col justify-between h-full glow-border"
            >
              <div className="space-y-4">
                {/* Name */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={status === 'sending'}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-xl border bg-white/5 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary ${
                      isLightTheme 
                        ? 'border-gray-200 text-black placeholder-gray-400' 
                        : 'border-white/10 text-white placeholder-gray-500'
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={status === 'sending'}
                    placeholder="Enter your email"
                    className={`w-full px-4 py-3 rounded-xl border bg-white/5 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary ${
                      isLightTheme 
                        ? 'border-gray-200 text-black placeholder-gray-400' 
                        : 'border-white/10 text-white placeholder-gray-500'
                    }`}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={status === 'sending'}
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl border bg-white/5 text-sm transition-all resize-none focus:outline-none focus:ring-1 focus:ring-primary ${
                      isLightTheme 
                        ? 'border-gray-200 text-black placeholder-gray-400' 
                        : 'border-white/10 text-white placeholder-gray-500'
                    }`}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="w-full flex items-center justify-center space-x-2 py-3 px-6 text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-primary to-secondary rounded-xl hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-80 transition-all cursor-none"
              >
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <span>Message Sent!</span>
                    <CheckCircle2 size={16} className="text-green-300 animate-bounce" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
