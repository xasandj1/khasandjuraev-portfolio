'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, Code2, Heart, Coffee } from 'lucide-react';
import { useLanguage } from '@/lib/context';

export default function About() {
  const { t } = useLanguage();
  
  const calculateAge = () => {
    const birthDate = new Date('2002-06-21');
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const stats = [
    {
      icon: Calendar,
      label: t.about.age,
      value: calculateAge().toString(),
      color: 'from-white/5 to-white/10',
    },
    {
      icon: MapPin,
      label: t.about.location,
      value: 'Tashkent',
      color: 'from-white/5 to-white/10',
    },
    {
      icon: Briefcase,
      label: t.about.experience,
      value: '3+ Years',
      color: 'from-white/5 to-white/10',
    },
  ];

  const highlights = [
    { icon: Code2, text: t.about.cleanCode, color: 'text-gray-400' },
    { icon: Heart, text: t.about.passionateDev, color: 'text-gray-400' },
    { icon: Coffee, text: t.about.coffeeEnthusiast, color: 'text-gray-400' },
  ];

  const techStack = [
    'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 
    'Python', 'Node.js', 'Git', 'REST APIs'
  ];

  return (
    <section id="about" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-50" />
      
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
            {t.about.getToKnowMe}
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6">
            {t.about.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative p-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-6 mb-12">
          {/* Bio Card - Takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="h-full p-6 lg:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                {t.about.myStory}
              </h3>
              <div className="space-y-3 text-gray-400 leading-relaxed text-sm">
                <p>
                  {t.about.bio}
                </p>
                <p>
                  {t.about.currentWork}
                </p>
                <p>
                  {t.about.hobbies}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights Card - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="h-full p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-6">{t.about.whatDrivesMe}</h3>
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                      <highlight.icon className={`w-5 h-5 ${highlight.color}`} />
                    </div>
                    <span className="text-gray-300 font-medium text-sm">{highlight.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-xl font-semibold text-gray-400 mb-8">{t.about.techStackTitle}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/20 hover:scale-110 transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
