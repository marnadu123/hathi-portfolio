/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AtmosphericBackground from './components/AtmosphericBackground';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div id="app-root-wrapper" className="relative min-h-screen selection:bg-primary-container selection:text-on-primary-container font-sans text-on-surface bg-background">
      {/* GL Fluid Ambient Shader Background */}
      <AtmosphericBackground />

      {/* Floating Glass Header */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Structural Layout */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-28 space-y-16">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Career Profile overlay */}
      {isResumeOpen && (
        <ResumeModal onClose={() => setIsResumeOpen(false)} />
      )}
    </div>
  );
}
