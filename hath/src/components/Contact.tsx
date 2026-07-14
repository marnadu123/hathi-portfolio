/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, Share2, Linkedin, Github, Twitter, Send, CheckCircle2, RefreshCw } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus('sending');
    // Simulate sending network request
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-primary/5 blur-[110px] pointer-events-none rounded-full" />

      {/* Header text */}
      <div className="text-center mb-16 space-y-4">
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Collaborate</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">Let's Build Something Great</h2>
        <p className="text-on-surface-variant font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Open for collaborations on AI projects, freelance software development, database optimization, or research opportunities.
        </p>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Call card */}
          <a
            id="contact-phone-card"
            href="tel:+919944062140"
            className="glass-card p-6 flex items-center gap-6 hover-lift bg-white/40 block border border-outline-variant/30 hover:border-primary/25 transition-all group hover:shadow-lg"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Call Me</p>
              <p className="text-on-surface font-display font-semibold text-base md:text-lg">+91 9944062140</p>
            </div>
          </a>

          {/* Email card */}
          <a
            id="contact-email-card"
            href="mailto:hathiiims@gmail.com"
            className="glass-card p-6 flex items-center gap-6 hover-lift bg-white/40 block border border-outline-variant/30 hover:border-primary/25 transition-all group hover:shadow-lg"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Email Me</p>
              <p className="text-on-surface font-display font-semibold text-base md:text-lg">hathiiims@gmail.com</p>
            </div>
          </a>

          {/* Social connections */}
          <div
            id="contact-social-card"
            className="glass-card p-6 flex items-center gap-6 bg-white/40 border border-outline-variant/30 transition-all hover:shadow-lg"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
              <Share2 size={24} />
            </div>
            <div className="space-y-1.5 flex-1">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Social Channels</p>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-xl text-on-surface-variant hover:text-primary hover:scale-110 transition-all border border-outline-variant/20 shadow-sm"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-xl text-on-surface-variant hover:text-primary hover:scale-110 transition-all border border-outline-variant/20 shadow-sm"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-xl text-on-surface-variant hover:text-primary hover:scale-110 transition-all border border-outline-variant/20 shadow-sm"
                  title="Twitter"
                >
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Container (7 cols) */}
        <div id="contact-form-card" className="lg:col-span-7 glass-card p-8 md:p-10 bg-white/60 border border-outline-variant/30 shadow-md">
          <AnimatePresence mode="wait">
            {formStatus !== 'success' ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-on-surface-variant tracking-wide">Your Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Connor"
                      className="w-full p-3.5 text-sm bg-white/85 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all shadow-inner-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-on-surface-variant tracking-wide">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sarah@example.com"
                      className="w-full p-3.5 text-sm bg-white/85 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all shadow-inner-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface-variant tracking-wide">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Research Collaboration / Project Inquiry"
                    className="w-full p-3.5 text-sm bg-white/85 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all shadow-inner-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface-variant tracking-wide">Your Message</label>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your project overview, timeline, or requirements here..."
                    className="w-full p-3.5 text-sm bg-white/85 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all resize-none shadow-inner-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full sm:w-auto px-8 py-3.5 bg-primary text-on-primary rounded-full font-sans text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary-container hover:text-on-primary-container hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-wait"
                >
                  {formStatus === 'sending' ? (
                    <>
                      <RefreshCw className="animate-spin" size={16} />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-4"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto border border-green-100 shadow-md">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-display font-bold text-xl text-on-surface">Message Dispatched!</h3>
                <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Abdul has received your request and will contact you directly within 24 business hours.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-2 bg-primary/10 text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
