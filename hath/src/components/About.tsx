/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, BookOpen, BrainCircuit, Code2 } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <BookOpen className="text-primary" size={24} />,
      title: 'Academic Path',
      desc: 'SIT B.E. Computer Science, specializing in Artificial Intelligence and Machine Learning.',
    },
    {
      icon: <BrainCircuit className="text-primary" size={24} />,
      title: 'ML Specialization',
      desc: 'Developing predictive algorithms, neural network fine-tuning, and exploratory modeling.',
    },
    {
      icon: <Code2 className="text-primary" size={24} />,
      title: 'Software Dev',
      desc: 'Building Python analytical workflows and reliable desktop/web interfaces.',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="absolute top-1/2 right-0 w-[250px] h-[250px] bg-secondary/5 blur-[90px] rounded-full pointer-events-none" />

      <motion.div
        id="about-container-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="glass-card p-8 md:p-12 shadow-sm relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left: Icon Badge */}
          <div className="w-24 h-24 flex-shrink-0 bg-primary/10 rounded-2xl flex items-center justify-center shadow-inner">
            <User className="text-primary" size={48} />
          </div>

          {/* Right: Intro text */}
          <div className="space-y-6 flex-1">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs font-bold text-primary tracking-widest uppercase">Overview</span>
              <h2 className="font-display text-3xl font-bold text-on-surface">About Me</h2>
              <div className="h-1 w-16 bg-primary rounded-full mx-auto lg:mx-0" />
            </div>

            <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed text-center lg:text-left">
              I am a Computer Science (AI & ML) student at Sethu Institute of Technology. I enjoy developing intelligent software, analyzing data, and building practical applications using Python and modern technologies. My focus lies at the intersection of mathematical theory and engineering excellence.
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-5 bg-white/50 backdrop-blur-sm rounded-2xl border border-outline-variant/30 hover:border-primary/25 transition-all hover:shadow-md hover:bg-white"
                >
                  <div className="mb-3 p-2 bg-primary/5 rounded-xl w-fit">{item.icon}</div>
                  <h4 className="font-display font-bold text-sm text-on-surface mb-1">{item.title}</h4>
                  <p className="font-sans text-xs text-on-surface-variant/90 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
