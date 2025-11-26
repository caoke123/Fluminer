
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Volume2, Clock, ChevronLeft, ChevronRight, Activity, Cpu, Calendar, Newspaper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNews } from '../contexts/NewsContext';
import { PRODUCTS, HERO_CAROUSEL_ITEMS } from '../constants';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const { getLatestNews } = useNews();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const latestNews = getLatestNews(3);

  // Countdown Logic
  useEffect(() => {
    const targetDate = new Date('2026-01-01T00:00:00').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Carousel Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 8000); // Slower interval for better readability
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_CAROUSEL_ITEMS.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_CAROUSEL_ITEMS.length) % HERO_CAROUSEL_ITEMS.length);
  };

  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 3);
  const l2Product = PRODUCTS.find(p => p.id === 'l2');

  return (
    <div className="w-full overflow-x-hidden">
      {/* 
        ========================================
        NEW HERO SECTION 
        ========================================
      */}
      <section className="relative mt-20 h-[calc(100vh-5rem)] min-h-[650px] flex items-center bg-gray-50 dark:bg-[#050505] transition-colors duration-500 overflow-hidden">
        
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Tech Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          
          {/* Ambient Orbs */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 dark:bg-brand/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-900/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 h-full">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentSlide}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center h-full"
            >
              {/* Text Content (Left) */}
              <div className="order-2 lg:order-1 flex flex-col justify-center items-start pt-8 lg:pt-0">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full"
                >
                  <div className="flex items-center space-x-2 mb-6">
                    <span className="h-px w-8 bg-brand"></span>
                    <span className="text-brand font-mono font-bold text-xs uppercase tracking-widest">
                      Flagship Series
                    </span>
                  </div>

                  <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-[1.1] mb-6 uppercase tracking-tight">
                    {HERO_CAROUSEL_ITEMS[currentSlide].title[language]}
                  </h1>
                  
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-xl font-light leading-relaxed">
                    {HERO_CAROUSEL_ITEMS[currentSlide].subtitle[language]}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to={HERO_CAROUSEL_ITEMS[currentSlide].link}
                      className="inline-flex items-center justify-center px-8 py-4 bg-brand hover:bg-brand/90 text-white font-bold uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(0,212,255,0.3)] hover:shadow-[0_4px_30px_rgba(0,212,255,0.5)] rounded-lg group"
                    >
                      {t.home.explore}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  {/* Tech Specs Decoration */}
                  <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-8 text-gray-400 dark:text-gray-500 font-mono text-xs">
                    <div className="flex items-center">
                      <Cpu className="w-4 h-4 mr-2" />
                      <span>HIGH-PERFORMANCE</span>
                    </div>
                    <div className="flex items-center">
                      <Activity className="w-4 h-4 mr-2" />
                      <span>OPTIMIZED EFFICIENCY</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Image Content (Right) */}
              <div className="order-1 lg:order-2 relative flex justify-center items-center h-[400px] lg:h-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: 50 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative w-full max-w-lg z-10"
                >
                   {/* Product Glow */}
                   <div className="absolute inset-0 bg-brand/20 dark:bg-brand/30 blur-[60px] rounded-full scale-75 animate-pulse"></div>
                   
                   <img 
                     src={HERO_CAROUSEL_ITEMS[currentSlide].image[language]} 
                     alt={HERO_CAROUSEL_ITEMS[currentSlide].title[language]}
                     className="relative w-full h-auto object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-700"
                   />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation (Bottom Right) */}
        <div className="absolute bottom-8 right-8 z-20 flex items-center space-x-6">
          <div className="flex space-x-2">
            {HERO_CAROUSEL_ITEMS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx 
                    ? 'bg-brand w-8' 
                    : 'bg-gray-400 dark:bg-gray-600 hover:bg-brand'
                }`}
              />
            ))}
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={prevSlide}
              className="p-3 bg-white hover:bg-gray-100 dark:bg-[#1A1A1A] dark:hover:bg-[#262626] border border-gray-200 dark:border-[#333] rounded-full text-gray-900 dark:text-white transition-all shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="p-3 bg-white hover:bg-gray-100 dark:bg-[#1A1A1A] dark:hover:bg-[#262626] border border-gray-200 dark:border-[#333] rounded-full text-gray-900 dark:text-white transition-all shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products List */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-y border-gray-200 dark:border-[#262626] transition-colors duration-500">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                <span className="text-brand mr-2">/</span> {t.home.featured}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">ELITE MINING HARDWARE</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-brand font-bold uppercase tracking-widest text-xs hover:text-brand-dark transition-colors mt-4 md:mt-0">
              View All Models <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-gray-50 dark:bg-[#0F0F0F] border border-gray-200 dark:border-[#262626] rounded-2xl overflow-hidden hover:border-brand dark:hover:border-brand transition-colors group relative shadow-sm dark:shadow-none hover:shadow-xl"
              >
                <div className="h-72 bg-white dark:bg-[#080808] flex items-center justify-center relative border-b border-gray-200 dark:border-[#262626] p-8">
                  {/* Subtle Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.02)_50%,transparent_75%,transparent_100%)] dark:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[size:10px_10px]"></div>

                  <img src={product.images[0]} alt={t.productsData[product.id].name} className="h-full w-full object-contain group-hover:scale-105 transition-all duration-500 relative z-10" />
                  
                  {t.productsData[product.id].highlight && (
                    <span className="absolute top-4 right-4 bg-brand text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-widest rounded-full z-10 shadow-lg">
                      {t.productsData[product.id].highlight}
                    </span>
                  )}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 uppercase">{t.productsData[product.id].name}</h3>
                  <div className="flex justify-between items-center text-sm font-mono text-gray-500 dark:text-gray-400 mb-6 border-l-2 border-brand pl-3">
                    <span>{product.algorithm}</span>
                    <span className="text-brand font-bold">{product.specs.hashrate}</span>
                  </div>
                  <Link to={`/product/${product.id}`} className="block text-center w-full py-3 bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#333] hover:bg-brand hover:border-brand hover:text-white text-gray-900 dark:text-white uppercase font-bold text-sm tracking-widest transition-all rounded-lg">
                    {t.products.viewDetails}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 md:hidden text-center">
            <Link to="/products" className="inline-flex items-center text-brand font-bold uppercase tracking-widest text-xs hover:text-brand-dark transition-colors">
              View All Models <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* L2 Audio Highlight */}
      <section className="py-24 bg-gray-50 dark:bg-[#080808] overflow-hidden relative transition-colors duration-500">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-brand/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="flex items-center space-x-2 text-brand font-mono uppercase tracking-widest text-xs font-bold">
                <Volume2 className="w-5 h-5" />
                <span>Hybrid Innovation</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white uppercase leading-none">
                {t.home.l2Title}
              </h2>
              <div className="w-20 h-1.5 bg-brand"></div>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-lg">
                {t.home.l2Desc}
              </p>
              <ul className="space-y-5 text-gray-700 dark:text-gray-300 font-mono text-sm pt-4">
                <li className="flex items-center bg-white dark:bg-[#111] p-4 rounded-xl border border-gray-100 dark:border-[#222] shadow-sm"><Zap className="w-5 h-5 mr-4 text-brand" /> 280W ECO-MODE EFFICIENCY</li>
                <li className="flex items-center bg-white dark:bg-[#111] p-4 rounded-xl border border-gray-100 dark:border-[#222] shadow-sm"><Zap className="w-5 h-5 mr-4 text-brand" /> &lt;40dB WHISPER SILENT</li>
                <li className="flex items-center bg-white dark:bg-[#111] p-4 rounded-xl border border-gray-100 dark:border-[#222] shadow-sm"><Zap className="w-5 h-5 mr-4 text-brand" /> BLUETOOTH 5.0 HI-FI SPEAKER</li>
              </ul>
            </div>
            
            <div className="flex-1 flex justify-center w-full">
               {l2Product ? (
                 <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="w-full max-w-md relative"
                 >
                   {/* Decorative circle */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-transparent rounded-full blur-3xl scale-90"></div>
                   <img src={l2Product.images[0]} alt="L2 Miner Speaker" className="relative z-10 w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700" />
                 </motion.div>
               ) : (
                 <div className="w-full max-w-md aspect-square bg-gray-100 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl" />
               )}
            </div>
          </div>
        </div>
      </section>

      {/* L1 Pro Countdown */}
      <section className="py-24 bg-brand relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/60"></div> 
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%,transparent_100%)] bg-[size:20px_20px]"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
           <div className="inline-flex items-center px-6 py-2 border border-white/40 bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-8 rounded-full backdrop-blur-sm">
             <Clock className="w-3 h-3 mr-3" />
             FLUMINER-T3
           </div>
           
           <h2 className="text-4xl md:text-7xl font-black mb-16 text-white uppercase tracking-tighter">
             {t.home.l1Title}
           </h2>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
             {[
               { label: t.home.days, value: timeLeft.days },
               { label: t.home.hours, value: timeLeft.hours },
               { label: t.home.mins, value: timeLeft.minutes },
               { label: t.home.secs, value: timeLeft.seconds }
             ].map((item, idx) => (
               <div key={idx} className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/20 shadow-xl">
                 <div className="text-4xl md:text-6xl font-mono font-bold text-white mb-2 tracking-tighter">
                   {String(item.value).padStart(2, '0')}
                 </div>
                 <div className="text-white/80 text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold">{item.label}</div>
               </div>
             ))}
           </div>
        </div>
      </section>
      
      {/* Latest News Section */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] border-t border-gray-200 dark:border-[#262626]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                <span className="text-brand mr-2">/</span> {t.home.latestNews}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">INSIGHTS & UPDATES</p>
            </div>
            <Link to="/news" className="hidden md:flex items-center text-brand font-bold uppercase tracking-widest text-xs hover:text-brand-dark transition-colors mt-4 md:mt-0">
              {t.home.readMoreNews} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((newsItem, index) => (
              <motion.div
                key={newsItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to={`/news/${newsItem.id}`} className="block">
                  <div className="relative h-56 mb-6 overflow-hidden rounded-xl bg-gray-100 dark:bg-[#111]">
                    <img 
                      src={newsItem.image} 
                      alt={newsItem.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full flex items-center">
                      <Calendar className="w-3 h-3 mr-2" />
                      {newsItem.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand transition-colors line-clamp-2 leading-tight">
                    {newsItem.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed mb-4">
                    {newsItem.summary}
                  </p>
                  <span className="text-brand text-xs font-bold uppercase tracking-widest flex items-center">
                    {t.news.readMore} <ChevronRight className="w-3 h-3 ml-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 md:hidden text-center">
             <Link to="/news" className="inline-flex items-center text-brand font-bold uppercase tracking-widest text-xs hover:text-brand-dark transition-colors">
              {t.home.readMoreNews} <ArrowRight className="ml-2 w-4 h-4" />
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
