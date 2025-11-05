'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, Heart, ArrowUp } from 'lucide-react';
import { useLanguage } from '@/lib/context';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/xasandj1', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/djuraev', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:xasandj@icloud.com', label: 'Email' },
    { icon: Send, href: 'https://t.me/Djuraev', label: 'Telegram' },
  ];

  const quickLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gray-100 dark:bg-[#0a0a0a] border-t border-gray-300 dark:border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-50" />
      
      <div className="relative container px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Khasan Djuraev
            </h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Frontend Developer specializing in React, Next.js, and TypeScript.
            </p>
            
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/10"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400" />
                </a>
              ))}
            </div>
          </motion.div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <p>xasandj@icloud.com</p>
              <p>@Djuraev</p>
              <p>Tashkent, Uzbekistan</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500">
            © {currentYear} Khasan Djuraev. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
