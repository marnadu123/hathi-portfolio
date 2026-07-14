/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, FileText, Send } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Education', href: '#education', id: 'education' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple intersection observer behavior
      const scrollPosition = window.scrollY + 160;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = (target as HTMLElement).offsetTop - 100;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        id="main-navigation-bar"
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl rounded-full border border-primary/10 transition-all duration-300 z-50 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(107,56,212,0.08)] py-2.5 px-6'
            : 'bg-white/60 backdrop-blur-md shadow-[0_20px_50px_rgba(107,56,212,0.04)] py-4 px-8'
        }`}
      >
        <div className="flex justify-between items-center w-full">
          {/* Logo */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="font-display text-xl md:text-2xl font-bold text-primary tracking-tight"
          >
            Abdul Hathi
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-sm font-semibold tracking-wide transition-all duration-300 relative py-1 ${
                  activeSection === link.id
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex gap-4 items-center">
            <a
              id="nav-contact-button"
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              Contact
            </a>
            <button
              id="nav-resume-button"
              onClick={onOpenResume}
              className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-sans text-sm font-bold active:scale-95 transition-all hover:bg-primary hover:text-white shadow-sm flex items-center gap-2"
            >
              <FileText size={16} />
              Resume
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              id="nav-mobile-resume-trigger"
              onClick={onOpenResume}
              className="bg-primary-container text-on-primary-container p-2 rounded-full active:scale-95 transition-all shadow-sm"
              title="Open Resume"
            >
              <FileText size={18} />
            </button>
            <button
              id="nav-mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-on-surface hover:text-primary transition-colors p-1"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-xl rounded-3xl border border-primary/10 shadow-xl p-6 z-40 md:hidden flex flex-col gap-4"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-4 py-3 rounded-xl font-sans text-base font-semibold transition-all ${
                    activeSection === link.id
                      ? 'bg-primary/10 text-primary'
                      : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="h-px bg-primary/10 my-1" />

            <div className="flex flex-col gap-3">
              <a
                id="mobile-nav-contact"
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-primary/20 text-primary font-sans text-base font-bold text-center"
              >
                <Send size={18} />
                Contact Me
              </a>
              <button
                id="mobile-nav-resume"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-on-primary font-sans text-base font-bold text-center active:scale-95 transition-all"
              >
                <FileText size={18} />
                Interactive Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
