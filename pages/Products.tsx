import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'ALL' | 'SHA-256' | 'Scrypt'>('ALL');

  const filteredProducts = PRODUCTS.filter(p => 
    filter === 'ALL' ? true : p.algorithm === filter
  );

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
             <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">{t.products.title}</h1>
             <p className="text-gray-500 dark:text-gray-400 mt-2 font-mono text-sm">/ HIGH PERFORMANCE HARDWARE</p>
          </div>
          
          {/* Filters */}
          <div className="flex items-center space-x-1 mt-6 md:mt-0">
            <Filter className="w-4 h-4 text-brand mr-4" />
            {(['ALL', 'SHA-256', 'Scrypt'] as const).map((algo) => (
              <button
                key={algo}
                onClick={() => setFilter(algo)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-wider transition-all border rounded-full ${
                  filter === algo 
                    ? 'bg-brand border-brand text-white' 
                    : 'bg-transparent border-gray-300 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-600 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {algo === 'ALL' ? t.products.filterAll : algo}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={item}
              className="bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-[#262626] rounded-2xl overflow-hidden hover:border-brand dark:hover:border-brand transition-all group flex flex-col shadow-lg dark:shadow-none hover:shadow-xl dark:hover:shadow-[0_0_20px_rgba(0,212,255,0.1)]"
            >
              <div className="relative h-80 bg-gray-100 dark:bg-[#0A0A0A] p-8 flex items-center justify-center overflow-hidden border-b border-gray-200 dark:border-[#262626]">
                 {/* Background pattern */}
                 <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,#E5E7EB_50%,transparent_55%)] dark:bg-[linear-gradient(45deg,transparent_45%,#151515_50%,transparent_55%)] bg-[size:10px_10px] opacity-30"></div>
                 
                 <img src={product.images[0]} alt={t.productsData[product.id].name} className="h-full w-full object-contain group-hover:scale-105 transition-all duration-500 z-10" />
                 
                 {product.comingSoon && (
                   <div className="absolute inset-0 bg-white/60 dark:bg-black/80 backdrop-blur-[2px] flex items-center justify-center z-20">
                     <span className="text-2xl font-bold text-gray-800 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-gray-400 dark:to-white uppercase tracking-widest border-y-2 border-brand py-2">
                       {t.products.comingSoon}
                     </span>
                   </div>
                 )}
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white uppercase">{t.productsData[product.id].name}</h3>
                    <span className="text-xs text-brand font-mono mt-1 block">{product.algorithm}</span>
                  </div>
                  {!product.comingSoon && (
                    <div className="text-right">
                       <span className="block text-gray-900 dark:text-white font-bold text-lg">{product.specs.hashrate}</span>
                       <span className="block text-xs text-gray-500 dark:text-gray-500 uppercase">{t.detail.labels.hashrate}</span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 flex-1 leading-relaxed line-clamp-3">
                  {t.productsData[product.id].description}
                </p>

                <div className="mt-auto">
                   <Link 
                     to={`/product/${product.id}`}
                     className="flex items-center justify-center w-full py-4 font-bold uppercase tracking-widest text-xs transition-colors rounded-lg bg-gray-100 dark:bg-[#1A1A1A] text-gray-900 dark:text-white hover:bg-brand hover:text-white"
                   >
                     {product.comingSoon ? t.products.comingSoon : t.products.viewDetails}
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;