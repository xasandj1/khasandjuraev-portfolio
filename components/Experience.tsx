'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/context';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      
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
            Professional Journey
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6">
            {t.experience.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.experience.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

          {/* Experience Item */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-20 pb-12"
          >
            {/* Timeline Dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute left-5 top-2"
            >
              <div className="relative">
                <div className="w-4 h-4 rounded-full bg-white border-4 border-[#0f0f0f] relative z-10" />
                <div className="absolute inset-0 w-4 h-4 rounded-full bg-white animate-ping opacity-75" />
              </div>
            </motion.div>

            {/* Card */}
            <div className="group relative max-w-4xl">
              {/* Gradient Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="relative p-6 lg:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-wrap items-start gap-3 mb-5">
                  <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                      {t.experience.position}
                    </h3>
                    <p className="text-base text-gray-400 mb-3">{t.experience.company}</p>
                    
                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{t.experience.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>Tashkent, Uzbekistan</span>
                      </div>
                      <div className="flex items-center gap-2 px-2.5 py-1 bg-white/10 rounded-full">
                        <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-pulse" />
                        <span className="text-gray-300 font-medium">{t.experience.present}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2.5">
                  {t.experience.responsibilities.map((resp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-2.5 group/item"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                      <span className="text-sm text-gray-400 group-hover/item:text-gray-300 transition-colors">
                        {resp}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git'].map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-gray-400 hover:bg-white/10 hover:text-white transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Journey Milestone */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative pl-20"
          >
            {/* Timeline Dot */}
            <div className="absolute left-5 top-2 w-4 h-4 rounded-full bg-gray-700 border-4 border-[#0f0f0f]" />

            {/* Card */}
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center max-w-4xl">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t.experience.journeyContinues}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {t.experience.journeyDescription}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
