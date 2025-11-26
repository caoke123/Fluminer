import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, MessageSquare, CheckCircle, Maximize, Ruler, Gauge, Thermometer, Wifi, Activity, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PRODUCTS } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-gray-900 dark:text-white bg-gray-50 dark:bg-[#050505]">Product not found</div>;
  }

  const productText = t.productsData[product.id];

  const handleInquiry = () => {
    navigate('/contact', { state: { productName: productText.name } });
  };

  const splitFeature = (text: string) => {
    // Handle both English and Chinese colons
    const separators = [': ', '：'];
    for (const sep of separators) {
      const index = text.indexOf(sep);
      if (index !== -1) {
        return { 
          title: text.substring(0, index), 
          desc: text.substring(index + sep.length) 
        };
      }
    }
    return { title: '', desc: text };
  };

  const specsList = [
    { label: t.detail.labels.hashrate, value: product.specs.hashrate, icon: Activity },
    { label: t.detail.labels.power, value: product.specs.power, icon: Zap },
    { label: t.detail.labels.efficiency, value: product.specs.efficiency, icon: Gauge },
    { label: t.detail.labels.noise, value: product.specs.noise, icon: Volume2 },
    { label: t.detail.labels.dimensions, value: product.specs.dimensions, icon: Ruler },
    { label: t.detail.labels.weight, value: product.specs.weight, icon: Maximize },
    { label: t.detail.labels.voltage, value: product.specs.voltage, icon: Zap },
    { label: t.detail.labels.temperature, value: product.specs.temperature, icon: Thermometer },
    { label: t.detail.labels.connection, value: product.specs.connection, icon: Wifi },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-brand mb-8 transition-colors uppercase text-xs font-bold tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.detail.back}
        </Link>

        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-[#262626] rounded-3xl flex items-center justify-center p-8 overflow-hidden relative group shadow-lg dark:shadow-none">
              <img 
                src={product.images[selectedImage]} 
                alt={productText.name} 
                className="w-full h-full object-contain transition-all duration-500" 
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square bg-white dark:bg-[#0F0F0F] border rounded-xl overflow-hidden transition-all ${selectedImage === i ? 'border-brand ring-2 ring-brand/20' : 'border-gray-200 dark:border-[#262626] opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Header Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-4 flex items-center space-x-4">
               <span className="text-brand font-mono text-sm font-bold uppercase tracking-wider px-3 py-1 bg-brand/10 rounded-full">{product.algorithm}</span>
               {product.comingSoon && <span className="bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold px-3 py-1 uppercase rounded-full tracking-wider">Coming Soon</span>}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-tight">{productText.name}</h1>
            
            <div className="flex items-end space-x-2 mb-8 border-b border-gray-200 dark:border-gray-800 pb-8">
               <span className="text-3xl font-bold text-gray-900 dark:text-white">{product.price}</span>
               {product.price !== "Coming Soon" && <span className="text-gray-500 text-sm mb-1">{t.detail.price}</span>}
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-10 text-lg font-light">
              {productText.description}
            </p>

            {/* Quick Features List (Summary) */}
            <div className="mb-10">
               <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-4">Highlights</h3>
               <ul className="space-y-3">
                 {productText.features.slice(0, 3).map((feature, idx) => (
                   <li key={idx} className="flex items-start text-gray-600 dark:text-gray-300 text-sm">
                     <CheckCircle className="w-5 h-5 text-brand mr-3 shrink-0" />
                     <span>{feature}</span>
                   </li>
                 ))}
                 {productText.features.length > 3 && (
                   <li className="text-brand text-xs font-bold uppercase tracking-wider pl-8 pt-2">
                     + More details below
                   </li>
                 )}
               </ul>
            </div>

            {/* CTA */}
            <div className="mt-auto">
                <button 
                  onClick={handleInquiry}
                  className="w-full py-5 bg-brand hover:bg-brand/90 text-white font-bold uppercase tracking-widest transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] flex items-center justify-center rounded-xl"
                >
                  <MessageSquare className="w-5 h-5 mr-3" />
                  {t.detail.inquireNow}
                </button>
            </div>
          </motion.div>
        </div>

        {/* DETAILED FEATURES SECTION */}
        <div className="mb-24 pt-16 border-t border-gray-200 dark:border-[#262626]">
          <h2 className="text-3xl font-bold text-center mb-20 text-gray-900 dark:text-white uppercase tracking-wider">
             {t.detail.features}
          </h2>
          
          <div className="space-y-24">
            {productText.features.map((feature, idx) => {
              const { title, desc } = splitFeature(feature);
              // Cycle through images, ensures valid image index even if features > images
              const img = product.images[idx % product.images.length];
              const isReversed = idx % 2 !== 0;

              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-20 ${isReversed ? 'md:flex-row-reverse' : ''}`}
                >
                   <div className="flex-1 w-full">
                      <div className="aspect-[4/3] bg-white dark:bg-[#0F0F0F] rounded-3xl overflow-hidden p-8 flex items-center justify-center border border-gray-200 dark:border-[#262626] shadow-lg dark:shadow-none hover:shadow-xl transition-shadow">
                         <img src={img} alt={title} className="w-full h-full object-contain hover:scale-105 transition-transform duration-700" />
                      </div>
                   </div>
                   <div className="flex-1 space-y-4">
                      <div className="w-12 h-1 bg-brand rounded-full"></div>
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">{title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed font-light">{desc}</p>
                   </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technical Specs Table */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="flex items-center justify-center mb-8 space-x-3">
             <Gauge className="w-6 h-6 text-brand" />
             <h2 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wider">{t.detail.specs}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 dark:bg-[#262626] border border-gray-200 dark:border-[#262626] rounded-2xl overflow-hidden shadow-sm">
             {specsList.map((spec, idx) => (
               <div key={idx} className="bg-white dark:bg-[#0F0F0F] p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-[#141414] transition-colors">
                  <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">
                    {React.createElement(spec.icon, { className: "w-4 h-4 mr-3 text-brand" })}
                    {spec.label}
                  </div>
                  <div className="text-gray-900 dark:text-white font-mono font-bold text-sm text-right">
                    {spec.value}
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleInquiry}
        className="fixed bottom-6 right-6 w-14 h-14 bg-brand shadow-xl flex items-center justify-center text-white z-40 md:hidden rounded-full border-2 border-white dark:border-black"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default ProductDetail;
