'use client';

import { motion } from 'framer-motion';
import { Code2, Palette, Layers, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/lib/context';

export default function Skills() {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t.skills.frontend,
      icon: Code2,
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
      skills: [
        { name: 'HTML/CSS', level: 95, color: 'from-gray-400 to-gray-500' },
        { name: 'JavaScript', level: 90, color: 'from-gray-400 to-gray-600' },
        { name: 'React', level: 90, color: 'from-gray-300 to-gray-500' },
        { name: 'Next.js', level: 85, color: 'from-gray-400 to-gray-600' },
        { name: 'TypeScript', level: 80, color: 'from-gray-500 to-gray-700' },
      ],
    },
    {
      title: t.skills.styling,
      icon: Palette,
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
      skills: [
        { name: 'Tailwind CSS', level: 90, color: 'from-gray-400 to-gray-600' },
        { name: 'Bootstrap', level: 85, color: 'from-gray-300 to-gray-500' },
        { name: 'SASS', level: 85, color: 'from-gray-400 to-gray-600' },
        { name: 'Styled Components', level: 80, color: 'from-gray-500 to-gray-700' },
      ],
    },
    {
      title: t.skills.other,
      icon: Layers,
      color: 'from-white/5 to-white/10',
      iconColor: 'text-gray-400',
      skills: [
        { name: 'Git/GitHub', level: 90, color: 'from-gray-300 to-gray-500' },
        { name: 'Python', level: 70, color: 'from-gray-400 to-gray-600' },
        { name: 'Responsive Design', level: 95, color: 'from-gray-400 to-gray-500' },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-[#0a0a0a] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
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
            My Expertise
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6">
            {t.skills.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.skills.subtitle}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="group relative"
            >
              {/* Gradient Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 h-full">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <category.icon className={`w-6 h-6 ${category.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group/skill">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-300 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold text-gray-500 group-hover/skill:text-gray-400 transition-colors">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Progress Bar Container */}
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 1.5, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <div className="absolute right-0 top-0 w-2 h-full bg-white/50 blur-sm" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative group max-w-xl mx-auto"
        >
          {/* Subtle Border Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
          
          {/* Card Content */}
          <div className="relative p-8 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <TrendingUp className="w-7 h-7 text-gray-400" />
              <div className="text-5xl font-bold bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                3+
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t.skills.yearsOfExperience}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{t.skills.buildingModernApps}</p>
            <div className="mt-4 text-xs text-gray-500">
              IT-Projects Company
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
