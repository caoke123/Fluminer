import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, History } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-brand font-mono text-sm tracking-widest uppercase mb-4 block">Our Identity</span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">{t.about.title}</h1>
        </motion.div>

        {/* Story & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 dark:border-[#262626] rounded-3xl overflow-hidden shadow-lg dark:shadow-none mb-24 bg-white dark:bg-[#0F0F0F]">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#262626]"
          >
            <Users className="w-10 h-10 text-brand mb-8" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 uppercase">{t.about.storyTitle}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              {t.about.storyText}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12"
          >
            <Target className="w-10 h-10 text-brand mb-8" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 uppercase">{t.about.missionTitle}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              {t.about.missionText}
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-16">
            <History className="w-6 h-6 text-brand mr-4" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-wider">{t.about.timeline}</h2>
          </div>

          <div className="relative border-l border-gray-300 dark:border-gray-800 ml-6 md:ml-0 space-y-16">
            {[
              { year: '2021', title: 'Inception', desc: 'Fluminer founded in Singapore.' },
              { year: '2022', title: 'R&D Breakthrough', desc: 'Developed proprietary low-power chips.' },
              { year: '2023', title: 'Series T Launch', desc: 'Released FLUMINER-T1, reaching 100k sales.' },
              { year: '2024', title: 'Global Expansion', desc: 'Warehouses established in NA and EU.' },
              { year: '2025', title: 'The Future', desc: 'L1 Pro & L2 Consumer Series Launch.' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-12 md:pl-0"
              >
                {/* Dot */}
                <div className="absolute -left-[7px] top-1.5 w-4 h-4 bg-brand rounded-full outline outline-4 outline-gray-50 dark:outline-[#050505]"></div>
                
                <div className={`md:flex items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} justify-between md:w-full`}>
                   <div className="md:w-[45%] mb-2 md:mb-0"></div> {/* Spacer */}
                   
                   <div className={`md:w-[45%] ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                     <span className="text-brand font-mono font-bold text-3xl block mb-2 opacity-80">{item.year}</span>
                     <h3 className="text-gray-900 dark:text-white font-bold text-xl mb-3 uppercase">{item.title}</h3>
                     <p className="text-gray-600 dark:text-gray-400 text-sm font-light border-t border-gray-200 dark:border-gray-800 pt-3 inline-block">{item.desc}</p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;