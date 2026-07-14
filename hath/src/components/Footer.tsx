/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Linkedin, Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: <Linkedin size={18} />, label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: <Github size={18} />, label: 'GitHub', url: 'https://github.com' },
    { icon: <Twitter size={18} />, label: 'Twitter', url: 'https://twitter.com' },
    { icon: <Mail size={18} />, label: 'Email', url: 'mailto:hathiiims@gmail.com' },
  ];

  return (
    <footer id="app-footer" className="bg-white/40 border-t border-outline-variant/20 py-12 mt-16 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left column */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <h3 className="font-display text-lg font-bold text-primary">Abdul Hathi</h3>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant text-center md:text-left">
            © 2026 Abdul Hathi. Built with precision and intelligence. All rights reserved.
          </p>
        </div>

        {/* Right column */}
        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-sans text-xs md:text-sm font-semibold text-on-surface-variant hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
