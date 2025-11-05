'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Send, Download } from 'lucide-react';
import { useLanguage } from '@/lib/context';

export default function Hero() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-200 dark:bg-[#0a0a0a]">
        <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-gray-300"></span>
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
                  <span className="block text-gray-900 dark:text-white">Khasan</span>
                  <span className="block text-gray-900 dark:text-white">Djuraev</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-200 dark:bg-[#0a0a0a]">
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      </div>

      {/* Gradient Orbs - Very Subtle */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-white/5 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-white/5 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-gray-300"></span>
              </div>
              <span className="text-sm font-medium text-gray-300">{t.hero.greeting}</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
                <span className="block text-white">Khasan</span>
                <span className="block bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                  Djuraev
                </span>
              </h1>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-400">
                {t.hero.title}
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-500 max-w-xl leading-relaxed"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
              >
                <span className="relative z-10">{t.hero.contactMe}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white/5 dark:text-white text-gray-900 rounded-xl font-semibold border border-gray-300 dark:border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/cv.pdf"
                download="Xasan_Djuraev_CV.pdf"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white/5 dark:text-white text-gray-900 rounded-xl font-semibold border border-gray-300 dark:border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                <span>{t.hero.downloadCV}</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-2 pt-8"
            >
              <span className="text-sm text-gray-600 dark:text-gray-500 mr-2">{t.hero.followMe}</span>
              {[
                { icon: Github, href: 'https://github.com/xasandj1', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/djuraev', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:xasandj@icloud.com', label: 'Email' },
                { icon: Send, href: 'https://t.me/Djuraev', label: 'Telegram' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group relative p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Decorative Background - Subtle */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/3 to-white/5 rounded-[2rem] blur-3xl opacity-50" />
            
            {/* Main Image Container */}
            <div className="relative aspect-square max-w-xl mx-auto">
              {/* Rotating Border */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/20 via-white/10 to-white/20 animate-spin-slow" style={{ animationDuration: '8s' }} />
              
              {/* Image */}
              <div className="absolute inset-[2px] rounded-[2rem] overflow-hidden bg-[#0f0f0f] border border-white/10">
                <div className="w-full h-full flex items-center justify-center backdrop-blur-sm">
                  {/* Placeholder - replace with actual image */}
                  <div className="relative">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border-4 border-white/10">
                      <span className="text-8xl font-bold bg-gradient-to-br from-gray-400 to-gray-600 bg-clip-text text-transparent">
                        KD
                      </span>
                    </div>
                    {/* Decorative dots - subtle */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-pulse" />
                    <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold text-white">{t.hero.availableForWork}</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">3+</span>
                  <span className="text-sm text-gray-400">Years<br/>Experience</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-gray-600">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-gray-800 rounded-full p-1.5 flex justify-center"
          >
            <div className="w-1 h-2 bg-gray-700 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
