/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Terminal, CheckCircle2, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'ml' | 'analysis' | 'fullstack'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((proj) => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  const categories = [
    { label: 'All Projects', id: 'all' as const },
    { label: 'Machine Learning', id: 'ml' as const },
    { label: 'Exploratory Analysis', id: 'analysis' as const },
    { label: 'Full Stack', id: 'fullstack' as const },
  ];

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-3">
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Portfolio</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">Featured Projects</h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl">
            Showcasing a curated track of machine learning algorithms, analytical research, and robust operations managers.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all ${
                filter === cat.id
                  ? 'bg-primary text-on-primary shadow-md shadow-primary/20'
                  : 'bg-white/75 text-on-surface-variant hover:bg-primary/5 hover:text-primary border border-outline-variant/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid wrapper */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -8 }}
              className="glass-card overflow-hidden group hover:shadow-[0_20px_45px_rgba(107,56,212,0.08)] hover:border-primary/20 flex flex-col h-full bg-white transition-all duration-300"
            >
              {/* Media banner */}
              <div className="h-48 bg-surface-container-high relative overflow-hidden shrink-0">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <span className="px-2 py-0.5 bg-white/95 text-primary text-[10px] font-bold uppercase rounded-md shadow-sm border border-primary/10">
                    {project.category === 'ml' ? 'ML Model' : project.category === 'analysis' ? 'Data Analysis' : 'Full Stack'}
                  </span>
                </div>
              </div>

              {/* Content body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 bg-primary/5 text-primary text-[10px] font-bold uppercase rounded border border-primary/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display font-bold text-xl text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                  {project.description}
                </p>

                {/* Key Metrics block */}
                {project.metrics && (
                  <div className="grid grid-cols-2 gap-4 py-3 border-t border-b border-outline-variant/30 mb-6 bg-surface-container-low/35 px-3 rounded-xl">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="text-center md:text-left">
                        <span className="block text-[9px] uppercase font-bold text-on-surface-variant/70 tracking-wider">
                          {m.label}
                        </span>
                        <span className="text-sm font-black text-primary">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card Actions */}
                <div className="flex items-center justify-between mt-auto">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline hover:gap-2 transition-all"
                  >
                    <Terminal size={14} /> Full Spec Case Study
                  </button>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-2 rounded-full bg-primary/5 text-primary hover:bg-primary hover:text-on-primary transition-all shadow-sm"
                    title="View Details"
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-outline-variant/30 max-h-[85vh] flex flex-col"
            >
              {/* Banner */}
              <div className="h-64 relative bg-surface-container-high shrink-0">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${selectedProject.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/45 hover:bg-black/70 text-white rounded-full transition-colors"
                  title="Close Case Study"
                >
                  <X size={20} />
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="flex gap-1.5 flex-wrap">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-bold px-2 py-0.5 bg-primary text-on-primary rounded uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal scrollable body */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                <div className="space-y-2">
                  <h4 className="font-display text-xs font-bold tracking-widest text-primary uppercase">Project Overview</h4>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>
                </div>

                {selectedProject.metrics && (
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold tracking-widest text-primary uppercase">Performance Metrics</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                      {selectedProject.metrics.map((m) => (
                        <div key={m.label} className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex flex-col">
                          <span className="text-[10px] uppercase font-bold text-on-surface-variant/70 tracking-wider mb-1">
                            {m.label}
                          </span>
                          <span className="text-xl font-black text-primary">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.highlights && (
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold tracking-widest text-primary uppercase">Core Implementation Details</h4>
                    <div className="space-y-2.5">
                      {selectedProject.highlights.map((hl, i) => (
                        <div key={i} className="flex gap-3 text-sm text-on-surface-variant">
                          <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={16} />
                          <span className="leading-relaxed">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal footer */}
              <div className="p-6 bg-surface-container-low border-t border-outline-variant/30 flex justify-end gap-3 shrink-0">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 bg-white border border-outline-variant/50 hover:bg-surface-container-low text-on-surface-variant font-sans text-xs font-bold rounded-full transition-all"
                >
                  Close Spec
                </button>
                <a
                  href={`mailto:hathiiims@gmail.com?subject=Inquiry regarding ${selectedProject.title}`}
                  className="px-6 py-2.5 bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-sans text-xs font-bold rounded-full transition-all flex items-center gap-1.5"
                >
                  Request Source & Demo
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
