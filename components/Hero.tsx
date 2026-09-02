
import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Linkedin, MapPin, ChevronRight, Sparkles, MonitorSmartphone, MousePointer2, Github, BookOpen } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GitHubLive } from './GitHubLive';

const Hero: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  const rotateX = useTransform(dy, [-300, 300], [10, -10]);
  const rotateY = useTransform(dx, [-300, 300], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-[#020617]">
      {/* Dynamic Background Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.15, 0.3, 0.15],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="glow-orbit top-1/4 -left-20 w-[600px] h-[600px] bg-blue-600/20"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1.4, 1, 1.4],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="glow-orbit bottom-1/4 -right-20 w-[700px] h-[700px] bg-purple-600/20"
      ></motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Disponible pour de nouveaux défis</span>
          </motion.div>

          <h1 className="text-7xl md:text-[110px] font-black leading-[0.8] tracking-tighter text-white">
            Full-Stack<br />
            <span className="gradient-text italic font-medium tracking-normal">& Data Science</span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-lg leading-relaxed font-light">
            Développeur <span className="text-white font-bold">React / Vite / PWA</span> & étudiant en <span className="text-white font-bold">Data Science</span>. 
            Je conçois des produits web premium — du code à l'expérience utilisateur.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-black rounded-full font-black text-lg transition-all flex items-center gap-3 shadow-2xl shadow-white/10"
            >
              DÉCOUVRIR MES PROJETS
              <ChevronRight className="w-6 h-6" />
            </motion.a>
            
            <div className="flex items-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.1, rotate: 5, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-400 transition-all border-white/5"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-7 h-7" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, rotate: -5, backgroundColor: 'rgba(244, 114, 182, 0.1)' }}
                href="https://github.com/mohamedeyaf820" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-all border-white/5"
                aria-label="GitHub"
              >
                <Github className="w-7 h-7" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
                href={`mailto:${PERSONAL_INFO.email}`} 
                className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-purple-400 transition-all border-white/5"
                aria-label="Email"
              >
                <Mail className="w-7 h-7" />
              </motion.a>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-8 pt-10 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-t border-white/5">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-blue-500" />
              {PERSONAL_INFO.location}
            </div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-purple-500" />
              Data Science & Web Dev
            </div>
          </div>
        </motion.div>

        <motion.div 
          style={{ rotateX, rotateY, perspective: 1000 }}
          initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1
