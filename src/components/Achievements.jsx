import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Search,
  Grid,
  Calendar,
  ExternalLink,
  Download,
  X,
  Briefcase,
  Code,
  Trophy,
  BookOpen,
  Filter,
  CheckCircle2
} from 'lucide-react';
// import sih from "../../public/sih";

// Dataset of Certifications and Achievements
const certificatesData = [
  {
    id: 1,
    title: 'Web Development Internship Certificate',
    issuer: 'YHills Edutech Pvt. Ltd.',
    date: 'August 2025',
    timelineDate: '2025-08',
    duration: 'June 2025 – July 2025',
    credentialId: 'YHI-5015309',
    category: 'Internship',
    skills: ['React.js', 'Tailwind CSS', 'API Integration', 'Node.js', 'Frontend Architecture'],
    image: '/yhills.png',
    downloadUrl: '/yhills.png',
    verifyUrl: 'https://yhills.com/verify/YHI-5015309',
  },
 ,
  {
  id: 2,
  title: 'Cyber Awareness AI Prime',
  issuer: 'DSCI & NIT Foundation',
  date: 'February 2026',
  timelineDate: '2026-02',
  credentialId: '26P0613840013009122',
  registrationId: 'R26P0613840013009122',
  category: 'Cybersecurity',
  skills: [
    'Cyber Security',
    'AI Awareness',
    'Data Protection',
    'Digital Safety'
  ],
  image: '/cyber.png',
  downloadUrl: '/cyber.png',
  verifyUrl: ''
},
  {
    id: 3,
    title: 'Introduction to MongoDB in Python',
    issuer: 'DataCamp',
    date: 'April 2026',
    timelineDate: '2026-04',
    credentialId: '47136773',
    category: 'Development',
    skills: [
      'MongoDB',
      'Python',
      'Database Operations',
      'NoSQL Databases'
    ],
    image: '/mongodb.png',
    downloadUrl: '/mongodb.png',
    verifyUrl: 'https://www.datacamp.com'
  },
  {
    id: 4,
    title: 'Hack4Tech Hackathon Participation',
    issuer: 'Hack4Tech, GLA University',
    date: '2026',
    timelineDate: '2026',
    credentialId: '01ac61fe-5aef-4063-b3a3-1cfbd97d2e69',
    category: 'Hackathon',
    skills: [
      'Problem Solving',
      'Team Collaboration',
      'Innovation',
      'Rapid Prototyping'
    ],
    image: '/h4t.png',
    downloadUrl: '/h4t.png',
    verifyUrl: ''
  },
  {
  id: 5,
  title: 'Internal Smart India Hackathon 2025',
  issuer: 'GLA University, Mathura',
  date: 'August 2025',
  timelineDate: '2025-08',
  credentialId: 'N/A',
  category: 'Hackathon',
  skills: [
    'Innovation',
    'Problem Solving',
    'Teamwork',
    'Project Development'
  ],
  image: '/sih.png',
  downloadUrl: '/sih.png',
  verifyUrl: ''
},
  {
  id: 6,
  title: 'ISP 50 First Registrations Contest Webinar',
  issuer: 'Internshala Student Partner',
  date: 'June 2025',
  timelineDate: '2025-06',
  credentialId: null,
  category: 'Workshop',
  skills: [
    'Marketing',
    'Communication',
    'Leadership',
    'Community Building'
  ],
  image: '/internshala.png',
  downloadUrl: '/internshala.png',
  verifyUrl: ''
},
 {
  id: 7,
  title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
  issuer: 'Oracle University',
  date: 'September 2025',
  timelineDate: '2025-09',
  credentialId: '102593812OCI25AICFA',
  category: 'AI & Cloud',
  skills: [
    'Artificial Intelligence',
    'Cloud Computing',
    'OCI Fundamentals',
    'Machine Learning Concepts'
  ],
  image: '/oracle.png',
  downloadUrl: '/oracle.png',
  verifyUrl: ''
},
  {
  id: 8,
  title: 'Getting Started with Machine Learning Algorithms',
  issuer: 'Simplilearn SkillUp',
  date: 'January 2026',
  timelineDate: '2026-01',
  credentialId: '9726481',
  category: 'AI & Machine Learning',
  skills: [
    'Machine Learning Fundamentals',
    'Supervised Learning',
    'Unsupervised Learning',
    'Model Training',
    'Data Analysis'
  ],
  image: '/ml.png',
  downloadUrl: '/ml.png',
  verifyUrl: ''
},
  {
  id: 9,
  title: 'AI and Cybersecurity Awareness',
  issuer: 'TCS iON',
  date: 'May 2026',
  timelineDate: '2026-05',
  credentialId: '1678-31134853-1016',
  category: 'oracle',
  skills: [
    'AI Fundamentals',
    'Cybersecurity Awareness',
    'Digital Safety',
    'Risk Management'
  ],
  image: '/AI.png',
  downloadUrl: '/AI.png',
  verifyUrl: ''
},
 {
    id: 10,
    title: 'Web Development – Advanced CSS3 Selectors and HTML5 Elements',
    issuer: 'Alison',
    date: 'June 2025',
    timelineDate: '2025-06',
    credentialId: '1419-45228921',
    category: 'Development',
    skills: ['HTML5 Semantic Elements', 'Advanced CSS3 Selectors', 'Responsive Layouts', 'Flexbox & Grid'],
    image: '/alison.png',
    downloadUrl: '/alison.png',
    verifyUrl: 'https://alison.com/verify/1419-45228921',
  }
];

// Helper Animated Counter Component
const AnimatedCounter = ({ value, duration = 1.2 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) {
      setCount(end);
      return;
    }

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 25);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, hasStarted]);

  return <span ref={elementRef}>{count}</span>;
};

// Safe Image Component with skeleton loader
const CertificateImage = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full bg-gray-900/40 overflow-hidden flex items-center justify-center">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60">
          <div className="w-10 h-10 border-4 border-[#3B82F6]/30 border-t-[#3B82F6] rounded-full animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
      />
    </div>
  );
};

export default function Achievements({ isLightTheme }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'timeline'
  const [activeCert, setActiveCert] = useState(null);

  // Close modal on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (activeCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeCert]);

  // Statistics calculation
  const stats = {
    total: certificatesData.length-1,
    internships: certificatesData.filter(c => c.category === 'Internship').length,
    hackathons: certificatesData.filter(c => c.category === 'Hackathon').length,
    courses: certificatesData.filter(c => c.category === 'Development' || c.category === 'Workshop').length
  };

  // Filtered certificates list
  const filteredCerts = certificatesData.filter(cert => {
    const matchesFilter = filter === 'All' || cert.category === filter;
    const matchesSearch =
      cert.title.toLowerCase().includes(search.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(search.toLowerCase()) ||
      cert.skills.some(skill => skill.toLowerCase().includes(search.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  // Sort chronologically for the timeline (newest first, or oldest first)
  // Let's sort oldest first for a progressive timeline journey
  const timelineCerts = [...filteredCerts].sort((a, b) => a.timelineDate.localeCompare(b.timelineDate));

  const handleDownload = (imageUrl, fileName) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  const categories = ['All', 'Development', 'Internship', 'Hackathon', 'Workshop'];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#8B5CF6]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#3B82F6] bg-[#3B82F6]/10 px-4 py-1.5 rounded-full">
              Verification Portfolio
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold font-display mt-6 tracking-tight"
          >
            Certifications &{' '}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              Achievements
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`text-sm md:text-base leading-relaxed mt-4 ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}
          >
            A collection of certifications, courses, hackathons, and achievements that showcase my continuous learning, technical expertise, and commitment to professional growth.
          </motion.p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] mx-auto mt-6 rounded-full" />
        </div>

        {/* Header Statistics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 max-w-5xl mx-auto"
        >
          {/* Card 1: Total Certs */}
          <div className={`p-6 rounded-2xl glass-card flex flex-col items-center text-center transition-all duration-300 hover:border-[#3B82F6]/30 hover:shadow-lg ${isLightTheme ? 'shadow-black/5' : 'shadow-none'}`}>
            <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] mb-4">
              <Award size={24} />
            </div>
            <h4 className="text-3xl font-extrabold font-display">
              <AnimatedCounter value={stats.total} />
            </h4>
            <p className={`text-xs mt-2 font-medium tracking-wide uppercase ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>Total Credentials</p>
          </div>

          {/* Card 2: Internships */}
          <div className={`p-6 rounded-2xl glass-card flex flex-col items-center text-center transition-all duration-300 hover:border-[#3B82F6]/30 hover:shadow-lg ${isLightTheme ? 'shadow-black/5' : 'shadow-none'}`}>
            <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6] mb-4">
              <Briefcase size={24} />
            </div>
            <h4 className="text-3xl font-extrabold font-display">
              <AnimatedCounter value={stats.internships} />
            </h4>
            <p className={`text-xs mt-2 font-medium tracking-wide uppercase ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>Internships Done</p>
          </div>

          {/* Card 3: Hackathons */}
          <div className={`p-6 rounded-2xl glass-card flex flex-col items-center text-center transition-all duration-300 hover:border-[#3B82F6]/30 hover:shadow-lg ${isLightTheme ? 'shadow-black/5' : 'shadow-none'}`}>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-4">
              <Trophy size={24} />
            </div>
            <h4 className="text-3xl font-extrabold font-display">
              <AnimatedCounter value={stats.hackathons} />
            </h4>
            <p className={`text-xs mt-2 font-medium tracking-wide uppercase ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>Hackathons</p>
          </div>

          {/* Card 4: Courses Completed */}
          <div className={`p-6 rounded-2xl glass-card flex flex-col items-center text-center transition-all duration-300 hover:border-[#3B82F6]/30 hover:shadow-lg ${isLightTheme ? 'shadow-black/5' : 'shadow-none'}`}>
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-[#10B981] mb-4">
              <BookOpen size={24} />
            </div>
            <h4 className="text-3xl font-extrabold font-display">
              <AnimatedCounter value={stats.courses} />
            </h4>
            <p className={`text-xs mt-2 font-medium tracking-wide uppercase ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>Courses & Workshops</p>
          </div>
        </motion.div>

        {/* Controls Panel (Search, Filters, Layout Toggle) */}
        <div className={`p-4 rounded-2xl glass-card mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 max-w-6xl mx-auto border ${isLightTheme ? 'border-gray-200' : 'border-white/5'}`}>
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none shrink-0">
            <span className={`text-xs font-semibold uppercase tracking-wider hidden sm:inline mr-2 ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-200 shrink-0 select-none ${filter === cat
                  ? 'bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/20'
                  : isLightTheme
                    ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & View Toggle */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative flex-grow lg:w-64">
              <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isLightTheme ? 'text-gray-400' : 'text-gray-500'}`} />
              <input
                type="text"
                placeholder="Search certs or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full text-xs py-2.5 pl-10 pr-4 rounded-xl outline-none transition-all duration-300 ${isLightTheme
                  ? 'bg-gray-100 focus:bg-white focus:ring-2 focus:ring-[#3B82F6]/20 text-gray-800'
                  : 'bg-white/5 focus:bg-white/10 focus:ring-2 focus:ring-[#3B82F6]/20 text-white'
                  }`}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Layout Toggle */}
            <div className={`flex items-center p-1 rounded-xl shrink-0 ${isLightTheme ? 'bg-gray-100' : 'bg-white/5'}`}>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'grid'
                  ? 'bg-white text-[#3B82F6] shadow-sm'
                  : 'text-gray-500 hover:text-gray-300'
                  }`}
                title="Grid Layout"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'timeline'
                  ? 'bg-white text-[#3B82F6] shadow-sm'
                  : 'text-gray-500 hover:text-gray-300'
                  }`}
                title="Timeline Journey"
              >
                <Calendar size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredCerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 max-w-md mx-auto"
          >
            <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-4">
              <Filter size={24} />
            </div>
            <h3 className="text-lg font-bold">No results found</h3>
            <p className={`text-sm mt-2 ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
              We couldn't find any certificates matching "{search}" or in category "{filter}". Try modifying your search.
            </p>
          </motion.div>
        )}

        {/* Certificates Render Area */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            /* Grid View */
            <motion.div
              key="grid-layout"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
            >
              {filteredCerts.map((cert) => (
                <motion.div
                  key={cert.id}
                  layout
                  variants={cardVariants}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  onClick={() => setActiveCert(cert)}
                  className={`group rounded-2xl glass-card border flex flex-col h-full overflow-hidden transition-all duration-300 cursor-pointer text-left glow-border ${isLightTheme
                    ? 'border-gray-200/80 hover:shadow-xl hover:shadow-gray-200/50'
                    : 'border-white/5 hover:shadow-2xl hover:shadow-black/50'
                    }`}
                >
                  {/* Thumbnail Image Wrapper */}
                  <div className="relative aspect-[16/10] overflow-hidden shrink-0 border-b border-white/5">
                    <CertificateImage src={cert.image} alt={cert.title} />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-xs font-semibold text-white bg-[#3B82F6] px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow">
                        <Award size={14} /> Quick Preview
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      {/* Category and Date */}
                      <div className="flex items-center justify-between mb-3.5">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${cert.category === 'Internship'
                          ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]'
                          : cert.category === 'Development'
                            ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                            : cert.category === 'Hackathon'
                              ? 'bg-amber-500/10 text-amber-500'
                              : 'bg-[#10B981]/10 text-[#10B981]'
                          }`}>
                          {cert.category}
                        </span>
                        <span className={`text-xs flex items-center gap-1 ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                          <Calendar size={12} /> {cert.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-md font-bold font-display leading-snug line-clamp-2 group-hover:text-[#3B82F6] transition-colors duration-300 mb-2">
                        {cert.title}
                      </h3>

                      {/* Issuer */}
                      <p className={`text-xs font-medium mb-4 flex items-center gap-1.5 ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                        {cert.issuer}
                      </p>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {cert.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className={`text-[10px] px-2.5 py-1 rounded-md ${isLightTheme
                              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              : 'bg-white/5 text-gray-300 hover:bg-white/10'
                              }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action buttons */}
                    <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCert(cert);
                        }}
                        className="flex-grow py-2 text-center text-xs font-bold bg-[#3B82F6] hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Award size={14} /> View
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`p-2 rounded-lg border transition-colors flex items-center justify-center ${isLightTheme
                            ? 'border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-black'
                            : 'border-white/10 text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                          title="Verify Credential"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Timeline View */
            <motion.div
              key="timeline-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto relative px-4"
            >
              {/* Vertical timeline spine line */}
              <div className={`absolute top-0 bottom-0 w-0.5 left-4 md:left-1/2 md:-ml-0.25 ${isLightTheme ? 'bg-gray-200' : 'bg-white/5'}`} />

              <div className="space-y-12">
                {timelineCerts.map((cert, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="relative flex flex-col md:flex-row items-start"
                    >
                      {/* Spine Node Dot Indicator */}
                      <div className="absolute left-4 md:left-1/2 -translate-x-1.5 md:-translate-x-2 w-4 h-4 rounded-full bg-[#0A0A0A] border-2 border-[#3B82F6] z-20 flex items-center justify-center shadow-lg shadow-[#3B82F6]/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-ping" />
                      </div>

                      {/* Content panel */}
                      <div className={`w-full md:w-[46%] ml-8 md:ml-0 ${isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto'
                        }`}>
                        <div
                          onClick={() => setActiveCert(cert)}
                          className={`p-6 rounded-2xl glass-card border hover:border-[#3B82F6]/30 transition-all duration-300 cursor-pointer text-left ${isLightTheme ? 'border-gray-200' : 'border-white/5'
                            }`}
                        >
                          <div className={`flex flex-wrap items-center gap-2 mb-2 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                            <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${cert.category === 'Internship'
                              ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]'
                              : cert.category === 'Development'
                                ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                                : cert.category === 'Hackathon'
                                  ? 'bg-amber-500/10 text-amber-500'
                                  : 'bg-[#10B981]/10 text-[#10B981]'
                              }`}>
                              {cert.category}
                            </span>
                            <span className={`text-xs font-semibold flex items-center gap-1 ${isLightTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                              <Calendar size={12} /> {cert.date}
                            </span>
                          </div>

                          <h3 className="text-md font-bold font-display hover:text-[#3B82F6] transition-colors leading-snug mb-1">
                            {cert.title}
                          </h3>

                          <p className={`text-xs font-semibold mb-4 ${isLightTheme ? 'text-gray-600' : 'text-gray-300'}`}>
                            {cert.issuer}
                          </p>

                          {/* Skill Tags */}
                          <div className={`flex flex-wrap gap-1.5 mb-4 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                            {cert.skills.map((skill, idx) => (
                              <span
                                key={idx}
                                className={`text-[10px] px-2.5 py-0.5 rounded-md ${isLightTheme ? 'bg-gray-100 text-gray-600' : 'bg-white/5 text-gray-300'
                                  }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className={`flex items-center gap-2 pt-3 border-t border-white/5 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveCert(cert);
                              }}
                              className="text-xs font-bold text-[#3B82F6] hover:text-blue-400 transition-colors flex items-center gap-1"
                            >
                              <Award size={12} /> Preview
                            </button>
                            {cert.verifyUrl && (
                              <>
                                <span className="text-gray-600 text-xs">|</span>
                                <a
                                  href={cert.verifyUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="text-xs font-semibold text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                                >
                                  Verify <ExternalLink size={10} />
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Certificate Details Modal */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.92, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.92, y: 15, opacity: 0 }}
                transition={{ type: 'spring', duration: 0.45 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-4xl rounded-2xl glass-card border overflow-hidden relative shadow-2xl ${isLightTheme ? 'border-gray-200' : 'border-white/10'
                  }`}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveCert(null)}
                  className={`absolute right-4 top-4 p-2 rounded-full z-10 transition-colors ${isLightTheme
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-black'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12">

                  {/* Left: Certificate Graphic Preview */}
                  <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-[480px] border-b lg:border-b-0 lg:border-r border-white/5 relative bg-[#0A0A0A] flex items-center justify-center">
                    <CertificateImage src={activeCert.image} alt={activeCert.title} />
                  </div>

                  {/* Right: Info & Metadata */}
                  <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between h-auto lg:h-[480px] text-left">
                    <div>
                      {/* Category Label */}
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4 ${activeCert.category === 'Internship'
                        ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]'
                        : activeCert.category === 'Development'
                          ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                          : activeCert.category === 'Hackathon'
                            ? 'bg-amber-500/10 text-amber-500'
                            : 'bg-[#10B981]/10 text-[#10B981]'
                        }`}>
                        {activeCert.category}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-extrabold font-display leading-tight mb-3">
                        {activeCert.title}
                      </h3>

                      {/* Issuer */}
                      <p className="text-sm font-semibold text-[#3B82F6] flex items-center gap-1.5 mb-6">
                        <CheckCircle2 size={16} /> Issued by {activeCert.issuer}
                      </p>

                      {/* Metadata Table */}
                      <div className="space-y-3.5 mb-6">
                        <div className="flex justify-between border-b border-white/5 pb-2 text-xs">
                          <span className={isLightTheme ? 'text-gray-500' : 'text-gray-400'}>Issue Date:</span>
                          <span className="font-semibold">{activeCert.date}</span>
                        </div>
                        {activeCert.duration && (
                          <div className="flex justify-between border-b border-white/5 pb-2 text-xs">
                            <span className={isLightTheme ? 'text-gray-500' : 'text-gray-400'}>Duration:</span>
                            <span className="font-semibold">{activeCert.duration}</span>
                          </div>
                        )}
                        {activeCert.credentialId && (
                          <div className="flex justify-between border-b border-white/5 pb-2 text-xs">
                            <span className={isLightTheme ? 'text-gray-500' : 'text-gray-400'}>Credential ID:</span>
                            <span className="font-mono bg-white/5 px-2 py-0.5 rounded text-[10px] tracking-wide font-semibold text-[#8B5CF6]">
                              {activeCert.credentialId}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Skills Acquired */}
                      <div className="mb-8">
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${isLightTheme ? 'text-gray-600' : 'text-gray-400'}`}>
                          Skills Learned
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {activeCert.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className={`text-xs px-3 py-1 rounded-lg ${isLightTheme
                                ? 'bg-gray-100 text-gray-700 font-semibold'
                                : 'bg-white/5 text-gray-300 font-semibold'
                                }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Modal Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/5">
                      {activeCert.downloadUrl && (
                        <button
                          onClick={() => handleDownload(activeCert.downloadUrl, `${activeCert.title.replace(/\s+/g, '_')}_Certificate.png`)}
                          className="flex-grow py-3 px-4 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-blue-600 hover:to-indigo-600 text-white text-xs font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 cursor-none"
                        >
                          <Download size={15} /> Download Copy
                        </button>
                      )}

                      {activeCert.verifyUrl && (
                        <a
                          href={activeCert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`py-3 px-4 rounded-xl border text-xs font-bold text-center transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 cursor-none ${isLightTheme
                            ? 'border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-black'
                            : 'border-white/10 text-gray-300 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                          Verify Credential <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
