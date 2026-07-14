/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { SKILLS } from '../data';

// Helper to resolve icon by string name
function resolveIcon(name: string) {
  const IconComponent = (LucideIcons as any)[name];
  if (IconComponent) {
    return <IconComponent className="text-primary" size={28} />;
  }
  return <LucideIcons.Cpu className="text-primary" size={28} />;
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Title */}
      <div className="text-center mb-16 space-y-3">
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Expertise</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">Technical Arsenal</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            id={`skill-card-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="glass-card p-6 md:p-8 flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(107,56,212,0.06)] hover:border-primary/20 transition-all cursor-default"
          >
            <div>
              {/* Icon Container */}
              <div className="mb-6 p-3 bg-primary/5 rounded-2xl w-fit inline-flex items-center justify-center">
                {resolveIcon(skill.iconName)}
              </div>

              {/* Skill Name */}
              <h3 className="font-display font-bold text-lg text-on-surface mb-4">
                {skill.name}
              </h3>
            </div>

            {/* Tags wrapper */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/5 text-primary text-xs font-semibold rounded-full border border-primary/10 hover:bg-primary/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
