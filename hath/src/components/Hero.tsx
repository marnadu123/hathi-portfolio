/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const handleScrollToProjects = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      const top = (target as HTMLElement).offsetTop - 100;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between gap-12 py-16 md:py-24 relative overflow-hidden"
    >
      {/* Decorative blurred blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 -left-20 w-[300px] h-[300px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Hero Left: Intro Content */}
      <motion.div
        id="hero-content-left"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full md:w-3/5 space-y-6 text-center md:text-left z-10"
      >
        <motion.div
          id="hero-status-pill"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-sans text-xs font-bold uppercase tracking-wider shadow-sm border border-primary/5"
        >
          <Sparkles size={12} className="animate-pulse" />
          Available for Opportunities
        </motion.div>

        <h1 id="hero-main-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-on-surface leading-tight tracking-tight">
          Hello, I'm <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Abdul Hathi</span>
        </h1>

        <p id="hero-sub-title" className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-on-surface-variant max-w-xl leading-relaxed">
          Computer Science student specializing in Artificial Intelligence & Machine Learning
        </p>

        <p id="hero-tagline" className="font-sans text-sm sm:text-base text-on-surface-variant/80 max-w-lg leading-relaxed">
          Passionate about building intelligent applications, designing structured data models, and bridging the gap between math theory and robust code.
        </p>

        <div id="hero-action-buttons" className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
          <button
            id="hero-resume-action-btn"
            onClick={onOpenResume}
            className="px-8 py-4 bg-primary text-on-primary rounded-full font-sans text-sm font-bold shadow-lg shadow-primary/25 hover:bg-primary-container hover:text-on-primary-container transition-all hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Interactive Resume
          </button>
          
          <a
            id="hero-projects-action-btn"
            href="#projects"
            onClick={handleScrollToProjects}
            className="px-8 py-4 border border-primary/30 text-primary rounded-full font-sans text-sm font-bold hover:bg-primary/5 transition-all text-center flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-95"
          >
            View Projects
            <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>

      {/* Hero Right: Portrait Frame */}
      <motion.div
        id="hero-content-right"
        initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="w-full md:w-2/5 flex justify-center md:justify-end z-10"
      >
        <div className="relative">
          {/* Subtle decorative ring shadows */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 blur-3xl scale-110 animate-pulse duration-5000 pointer-events-none" />
          
          {/* Beautiful double border container */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border-4 border-primary p-2 bg-white/40 backdrop-blur-sm shadow-xl">
            <img
              id="hero-portrait-image"
              alt="Abdul Hathi Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full shadow-2xl bg-surface-container"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOHgTex9HTTqQOq4PTasFItbyKPZ9WCLkpfjeEs1UxaKmMaGf2cNrcnSViLpBp4ms2pj9wXa8wPKnEYBv4Lcr6G8qqo1ToB32H-5K9mCtZ6TeG0mejFpJiRhdrMAjSE2Pye76UxpiPDHK7F3gCKfLF0jQJnnPbzOoMVJ4Uyd4xFlv6MqHW93z_9c6nN_JY7tXdpYRUE3brcDc4FHuxRyb56xT6RLBxnrHxkrrpGPxAto3PsSbXLkzxCr4LqJRYHe7x7I8ZBcC0w4lI"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
