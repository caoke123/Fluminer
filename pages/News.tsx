
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, ChevronRight, Plus, Edit } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNews } from '../contexts/NewsContext';
import { useAuth } from '../contexts/AuthContext';

const News: React.FC = () => {
  const { t } = useLanguage();
  const { news } = useNews();
  const { isOperator } = useAuth();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 dark:border-gray-800 pb-8">
          <div>
             <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">{t.news.title}</h1>
             <p className="text-gray-500 dark:text-gray-400 mt-2 font-mono text-sm">{t.news.subtitle}</p>
          </div>
          
          {isOperator && (
            <Link 
              to="/news/create" 
              className="mt-6 md:mt-0 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-bold uppercase tracking-widest text-xs rounded-lg transition-colors flex items-center shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t.news.publish}
            </Link>
          )}
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {news.map((post) => (
            <motion.div
              key={post.id}
              variants={item}
              className="bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-[#262626] rounded-2xl overflow-hidden hover:border-brand dark:hover:border-brand transition-all group shadow-sm hover:shadow-xl"
            >
              <Link to={`/news/${post.id}`} className="block h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                   <div className="absolute inset-0 bg-gray-200 dark:bg-[#1a1a1a] animate-pulse"></div>
                   <img 
                     src={post.image} 
                     alt={post.title} 
                     className="relative w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                   />
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center space-x-4 text-xs font-mono text-gray-500 dark:text-gray-500 mb-4">
                     <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
                     <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {post.author}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-brand transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                    {post.summary}
                  </p>

                  <div className="mt-auto pt-6 border-t border-gray-100 dark:border-[#262626] flex items-center justify-between">
                    <div className="text-brand font-bold uppercase tracking-widest text-xs flex items-center">
                      {t.news.readMore} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                    
                    {isOperator && (
                      <Link
                        to={`/news/edit/${post.id}`}
                        className="flex items-center text-gray-500 hover:text-brand transition-colors text-xs"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        编辑
                      </Link>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default News;
