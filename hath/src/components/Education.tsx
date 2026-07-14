/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GraduationCap, Award, Languages } from 'lucide-react';
import { EDUCATION, LANGUAGES } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-24 relative grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Decorative background blur blob */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Left Column: Education (7 cols on desktop) */}
      <div className="lg:col-span-7 space-y-10">
        <div className="space-y-3">
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Academic track</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">Education</h2>
          <div className="h-1 w-16 bg-primary rounded-full" />
        </div>

        <div className="relative pl-8 border-l-2 border-primary/20 space-y-12">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Bullet node */}
              <div className="absolute -left-[41px] top-1.5 w-4.5 h-4.5 bg-primary rounded-full border-4 border-background shadow-md group-hover:scale-110 transition-transform" />

              {/* Course Period badge */}
              <span className="inline-block font-sans text-xs font-bold text-primary px-2.5 py-1 bg-primary/5 rounded-md border border-primary/10 mb-3">
                {edu.period}
              </span>

              {/* Institution details */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg md:text-xl text-on-surface">
                  {edu.degree}
                </h3>
                <p className="font-display text-sm font-semibold text-on-surface-variant flex items-center gap-1.5">
                  <GraduationCap size={16} className="text-primary" />
                  {edu.school}
                </p>
                <p className="font-sans text-xs md:text-sm text-on-surface-variant/80 leading-relaxed">
                  {edu.description}
                </p>

                {edu.details && (
                  <div className="pt-2 space-y-1.5">
                    {edu.details.map((detail, idx) => (
                      <div key={idx} className="flex gap-2 text-xs text-on-surface-variant/75 leading-relaxed">
                        <Award size={14} className="text-primary shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Column: Languages (5 cols on desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-5 glass-card p-8 md:p-10 h-fit bg-white/50 relative overflow-hidden flex flex-col gap-8 hover:shadow-[0_20px_40px_rgba(107,56,212,0.04)] transition-all duration-300"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Languages size={22} className="text-primary" />
            <h2 className="font-display text-xl md:text-2xl font-bold text-on-surface">Languages</h2>
          </div>
          <p className="text-on-surface-variant text-xs md:text-sm">
            Communicating effectively across native and international professional standards.
          </p>
        </div>

        <div className="space-y-6">
          {LANGUAGES.map((lang) => (
            <div key={lang.name} className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="font-sans font-bold text-sm text-on-surface">
                  {lang.name}
                </span>
                <span className="text-primary text-xs font-extrabold px-2 py-0.5 bg-primary/5 rounded">
                  {lang.level}
                </span>
              </div>

              {/* Progress Track */}
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-primary rounded-full bg-gradient-to-r from-primary to-secondary"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
