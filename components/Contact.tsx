'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Phone, MessageSquare, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/lib/context';
import { useState } from 'react';

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          language,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Xatolik yuz berdi');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Server bilan bog\'lanishda xatolik');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'xasandj@icloud.com',
      href: 'mailto:xasandj@icloud.com',
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
    },
    {
      icon: Send,
      label: 'Telegram',
      value: '@Djuraev',
      href: 'https://t.me/Djuraev',
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tashkent, Uzbekistan',
      href: null,
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
    },
  ];

  return (
    <section id="contact" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
      
      <div className="relative z-10 max-w-[1320px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 mb-4 text-sm font-semibold text-gray-400 bg-white/5 rounded-full border border-white/10"
          >
            Let&apos;s Connect
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            {/* Intro */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-blue-400" />
                {t.contact.getInTouch}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Have a project in mind or want to collaborate? I&apos;m always open to discussing new opportunities, 
                creative ideas, or just having a friendly chat about web development!
              </p>
            </motion.div>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative"
                >
                  {/* Gradient Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${info.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Card */}
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="relative flex items-center gap-3 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300 group"
                    >
                      <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <info.icon className={`w-5 h-5 ${info.iconColor}`} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">{info.label}</p>
                        <p className="text-sm text-white font-medium group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-400 transition-all">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="relative flex items-center gap-3 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                      <div className="p-3 bg-white/5 rounded-lg">
                        <info.icon className={`w-5 h-5 ${info.iconColor}`} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">{info.label}</p>
                        <p className="text-sm text-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-gray-300"></span>
                </div>
                <span className="text-gray-300 font-semibold">{t.contact.availableForWork}</span>
              </div>
              <p className="text-sm text-gray-400">
                {t.contact.acceptingProjects}
              </p>
            </motion.div>
          </div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-2xl" />
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="relative p-8 lg:p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                  {t.contact.name}
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder={t.contact.namePlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder={t.contact.emailPlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder={t.contact.messagePlaceholder}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                className={`w-full px-8 py-4 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group ${
                  status === 'loading'
                    ? 'bg-gray-500 cursor-not-allowed'
                    : status === 'success'
                    ? 'bg-green-500 hover:bg-green-600'
                    : status === 'error'
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-white hover:bg-gray-200 text-black'
                }`}
              >
                {status === 'loading' && (
                  <Loader2 className="w-5 h-5 animate-spin" />
                )}
                {status === 'success' && (
                  <CheckCircle2 className="w-5 h-5" />
                )}
                {status === 'error' && (
                  <AlertCircle className="w-5 h-5" />
                )}
                <span>
                  {status === 'loading'
                    ? 'Yuborilmoqda...'
                    : status === 'success'
                    ? 'Muvaffaqiyatli!'
                    : status === 'error'
                    ? errorMessage || 'Xatolik yuz berdi'
                    : t.contact.send}
                </span>
                {status === 'idle' && (
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </motion.button>

              <p className="text-xs text-center text-gray-500">
                {status === 'success' 
                  ? t.contact.successMessage
                  : t.contact.responseTime}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
