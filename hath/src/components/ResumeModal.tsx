/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Printer, Check, Copy, AlertCircle, FileText, Search, Sparkles } from 'lucide-react';
import { PROJECTS, SKILLS, EDUCATION, LANGUAGES } from '../data';

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [atsFeedback, setAtsFeedback] = useState<string[]>([]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hathiiims@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runAtsScan = () => {
    if (!jobDescription.trim()) return;

    // Simulated ATS scanner score based on keywords present in the JD vs Abdul's resume
    const text = jobDescription.toLowerCase();
    const keywords = [
      { term: 'python', weight: 15, name: 'Python Programming' },
      { term: 'machine learning', weight: 15, name: 'Machine Learning Fundamentals' },
      { term: 'tensorflow', weight: 10, name: 'TensorFlow / Deep Learning' },
      { term: 'pandas', weight: 10, name: 'Pandas / Data Analysis' },
      { term: 'matplotlib', weight: 8, name: 'Matplotlib / Data Visualization' },
      { term: 'sql', weight: 10, name: 'SQL Databases (MySQL, PostgreSQL)' },
      { term: 'git', weight: 8, name: 'Git Version Control' },
      { term: 'java', weight: 8, name: 'Java Programming' },
      { term: 'c++', weight: 8, name: 'C++ Systems Programming' },
      { term: 'html', weight: 4, name: 'Web Dev (HTML/CSS/JS)' },
      { term: 'algorithms', weight: 10, name: 'Advanced Algorithms & Data Structures' },
    ];

    let score = 40; // baseline score
    const foundKeywords: string[] = [];
    const missingKeywords: string[] = [];

    keywords.forEach((kw) => {
      if (text.includes(kw.term)) {
        score += kw.weight;
        foundKeywords.push(kw.name);
      } else {
        missingKeywords.push(kw.name);
      }
    });

    // Cap at 99% unless it's perfect matching
    const finalScore = Math.min(score, 98);
    setAtsScore(finalScore);

    const feedback: string[] = [];
    if (foundKeywords.length > 0) {
      feedback.push(`Matched high-impact skills: ${foundKeywords.slice(0, 3).join(', ')}.`);
    }
    if (missingKeywords.length > 0) {
      feedback.push(`Recommendation: Highlight experience in "${missingKeywords[0]}" if specifically required.`);
    } else {
      feedback.push('Perfect skill alignment! Abdul is an outstanding fit for this role.');
    }
    setAtsFeedback(feedback);
  };

  return (
    <div id="resume-modal-overlay" className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-md overflow-y-auto">
      {/* Printable CSS injected directly in the component */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-resume-area, #printable-resume-area * {
            visibility: visible;
          }
          #printable-resume-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          #resume-modal-overlay {
            background: white !important;
            position: absolute;
            padding: 0;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <motion.div
        id="resume-modal-container"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white w-full max-w-5xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-outline-variant/40"
      >
        {/* Header - No Print */}
        <div id="resume-modal-header" className="no-print flex items-center justify-between px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center text-primary">
              <FileText size={18} />
            </div>
            <h2 className="font-display font-bold text-lg text-on-surface">Interactive Career Profile</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="resume-copy-email-btn"
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-primary hover:bg-primary/5 transition-colors border border-primary/20"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Email'}
            </button>
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-primary text-on-primary px-4 py-1.5 rounded-full text-xs font-bold hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm"
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
              title="Close Profile"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Layout */}
        <div id="resume-modal-body" className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Main Printable Resume Column (8 cols on desktop) */}
          <div id="printable-resume-area-wrapper" className="lg:col-span-8 p-6 md:p-10 border-r border-outline-variant/20 bg-white">
            <div id="printable-resume-area" className="space-y-8 font-sans text-sm text-on-surface">
              {/* Header block */}
              <div className="border-b border-outline-variant/30 pb-6 text-center lg:text-left">
                <h1 className="font-display text-3xl font-bold text-primary">Abdul Hathi</h1>
                <p className="font-display text-base font-semibold text-on-surface-variant mt-1">Computer Science & AI/ML Engineer Student</p>
                
                <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 mt-4 text-xs font-medium text-on-surface-variant">
                  <span className="flex items-center gap-1">📍 Tamil Nadu, India</span>
                  <span className="flex items-center gap-1">📧 hathiiims@gmail.com</span>
                  <span className="flex items-center gap-1">📞 +91 9944062140</span>
                </div>
              </div>

              {/* Summary Section */}
              <div className="space-y-2">
                <h3 className="font-display text-xs font-bold tracking-widest text-primary uppercase">Professional Summary</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm">
                  Ambitious Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning at Sethu Institute of Technology. Solid foundational expertise across Python scripting, neural networks, predictive algorithms, data workflows, and robust application architectures. Possesses a sharp mathematical and logical focus, seeking research, developer, or analytical internships to create real-world intelligent systems.
                </p>
              </div>

              {/* Education Section */}
              <div className="space-y-4">
                <h3 className="font-display text-xs font-bold tracking-widest text-primary uppercase border-b border-outline-variant/20 pb-1">Education</h3>
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="space-y-2">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h4 className="font-bold text-on-surface text-sm">{edu.degree}</h4>
                        <p className="text-xs font-semibold text-on-surface-variant">{edu.school}</p>
                      </div>
                      <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/5 rounded">{edu.period}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{edu.description}</p>
                    {edu.details && (
                      <ul className="list-disc pl-4 text-xs text-on-surface-variant/85 space-y-1 mt-2">
                        {edu.details.map((detail, idx) => (
                          <li key={idx}>{detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Key Projects */}
              <div className="space-y-4">
                <h3 className="font-display text-xs font-bold tracking-widest text-primary uppercase border-b border-outline-variant/20 pb-1">Academic & Personal Projects</h3>
                <div className="space-y-4">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="space-y-1">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <h4 className="font-bold text-on-surface text-sm">{proj.title}</h4>
                        <div className="flex gap-1.5">
                          {proj.tags.map((tag) => (
                            <span key={tag} className="text-[10px] font-bold px-1.5 py-0.5 bg-surface-container-high text-on-surface-variant rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-on-surface-variant/90 leading-relaxed">{proj.longDescription || proj.description}</p>
                      {proj.highlights && (
                        <ul className="list-disc pl-4 text-xs text-on-surface-variant/80 space-y-0.5 mt-1">
                          {proj.highlights.map((hl, idx) => (
                            <li key={idx}>{hl}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills Overview */}
              <div className="space-y-3">
                <h3 className="font-display text-xs font-bold tracking-widest text-primary uppercase border-b border-outline-variant/20 pb-1">Technical Skills</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SKILLS.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <span className="font-semibold text-xs text-on-surface">{skill.name}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.tags.map((tag) => (
                          <span key={tag} className="text-[11px] font-semibold bg-primary/5 text-primary px-2 py-0.5 rounded-full border border-primary/10">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages Section */}
              <div className="space-y-2">
                <h3 className="font-display text-xs font-bold tracking-widest text-primary uppercase border-b border-outline-variant/20 pb-1">Languages</h3>
                <div className="flex gap-6">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-1.5">
                      <span className="font-semibold text-xs">{lang.name}</span>
                      <span className="text-xs text-on-surface-variant">({lang.level})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel: ATS Scanner (No Print) - 4 cols on desktop */}
          <div id="resume-sidebar-scanner" className="no-print lg:col-span-4 p-6 bg-surface-container-low flex flex-col gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-1.5 text-primary">
                <Sparkles size={18} />
                <h3 className="font-display font-bold text-sm">Interactive ATS Matcher</h3>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Recruiters! Paste your target job description or core keywords below to test how perfectly Abdul's profile fits your current opening.
              </p>

              <textarea
                id="ats-job-desc-textarea"
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste Job Description keywords here... (e.g. 'Looking for a Python developer with machine learning experience, TensorFlow, SQL databases...')"
                className="w-full p-3 text-xs bg-white border border-outline-variant/50 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
              />

              <button
                id="ats-scan-submit-btn"
                onClick={runAtsScan}
                disabled={!jobDescription.trim()}
                className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-2.5 rounded-xl text-xs font-bold hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Search size={14} />
                Calculate Compatibility
              </button>
            </div>

            {atsScore !== null && (
              <motion.div
                id="ats-score-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-white rounded-2xl border border-primary/10 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-on-surface-variant">ATS Compatibility Score</span>
                  <span className={`text-base font-black px-2 py-0.5 rounded ${
                    atsScore >= 80 ? 'text-green-600 bg-green-50' : 'text-primary bg-primary/5'
                  }`}>
                    {atsScore}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      atsScore >= 80 ? 'bg-green-500' : 'bg-primary'
                    }`}
                    style={{ width: `${atsScore}%` }}
                  />
                </div>

                <div className="space-y-1.5 pt-1">
                  {atsFeedback.map((fb, idx) => (
                    <div key={idx} className="flex gap-1.5 text-[11px] text-on-surface-variant leading-relaxed">
                      <span className="text-primary mt-0.5"><Check size={12} /></span>
                      <span>{fb}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="mt-auto p-4 bg-primary/5 rounded-2xl border border-primary/10 flex gap-2">
              <AlertCircle size={16} className="text-primary shrink-0 mt-0.5" />
              <p className="text-[11px] text-on-surface-variant leading-normal">
                This resume matches most standard developer benchmarks. Print to PDF to save a digital version or share instantly with your HR system.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
