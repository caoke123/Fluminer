import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // Schema
  const schema = yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    message: yup.string().required(),
  }).required();

  type FormData = yup.InferType<typeof schema>;

  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: yupResolver(schema)
  });

  // Pre-fill message if coming from product page
  useEffect(() => {
    if (location.state && (location.state as any).productName) {
      setValue('message', `I am interested in the ${(location.state as any).productName}. Please send me a quote including shipping to [Country].`);
    }
  }, [location, setValue]);

  const onSubmit = async (data: FormData) => {
    setStatus('sending');
    console.log("Sending email...", data);

    // Simulate EmailJS
    setTimeout(() => {
      // 90% success rate simulation
      if (Math.random() > 0.1) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] flex items-center transition-colors duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row border border-gray-200 dark:border-[#262626] bg-white dark:bg-[#0F0F0F] shadow-2xl rounded-3xl overflow-hidden">
          
          {/* Info Side - Branding */}
          <div className="bg-gray-100 dark:bg-[#111] p-12 md:w-2/5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#262626] relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,212,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[size:20px_20px]"></div>
            
            <div className="relative z-10">
              <span className="text-brand font-mono text-xs uppercase tracking-widest mb-4 block">Support & Sales</span>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 uppercase leading-tight">{t.contact.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">{t.contact.subtitle}</p>
            </div>
            
            <div className="relative z-10 mt-12">
               <a 
                 href="https://t.me/fluminerofficial" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center justify-center space-x-3 w-full py-4 bg-[#0088cc] hover:bg-[#007ebd] text-white transition-colors font-bold uppercase tracking-widest text-xs rounded-lg"
               >
                 <Send className="w-4 h-4" />
                 <span>{t.contact.telegram}</span>
               </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 md:w-3/5 bg-white dark:bg-[#0F0F0F]">
             {status === 'success' ? (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="h-full flex flex-col items-center justify-center text-center py-12"
               >
                 <div className="w-16 h-16 border-2 border-green-500 text-green-500 flex items-center justify-center mb-6 rounded-full">
                   <CheckCircle className="w-8 h-8" />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 uppercase">{t.contact.success}</h3>
                 <button onClick={() => setStatus('idle')} className="text-brand hover:text-brand/80 mt-8 text-sm font-bold uppercase tracking-widest border-b border-brand pb-1">
                   Send another message
                 </button>
               </motion.div>
             ) : (
               <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="group">
                    <label className="block text-xs font-bold text-brand uppercase tracking-widest mb-2 transition-colors">{t.contact.name}</label>
                    <input 
                      {...register('name')}
                      className={`w-full bg-gray-50 dark:bg-[#050505] border ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-[#262626]'} px-4 py-4 text-gray-900 dark:text-white focus:outline-none focus:border-brand transition-colors rounded-lg placeholder-gray-400 dark:placeholder-gray-700`}
                      placeholder="ENTER FULL NAME"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-2 uppercase">Required</p>}
                  </div>

                  <div className="group">
                    <label className="block text-xs font-bold text-brand uppercase tracking-widest mb-2 transition-colors">{t.contact.email}</label>
                    <input 
                      {...register('email')}
                      className={`w-full bg-gray-50 dark:bg-[#050505] border ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-[#262626]'} px-4 py-4 text-gray-900 dark:text-white focus:outline-none focus:border-brand transition-colors rounded-lg placeholder-gray-400 dark:placeholder-gray-700`}
                      placeholder="ENTER EMAIL ADDRESS"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-2 uppercase">Valid email required</p>}
                  </div>

                  <div className="group">
                    <label className="block text-xs font-bold text-brand uppercase tracking-widest mb-2 transition-colors">{t.contact.message}</label>
                    <textarea 
                      {...register('message')}
                      rows={5}
                      className={`w-full bg-gray-50 dark:bg-[#050505] border ${errors.message ? 'border-red-500' : 'border-gray-200 dark:border-[#262626]'} px-4 py-4 text-gray-900 dark:text-white focus:outline-none focus:border-brand transition-colors resize-none rounded-lg placeholder-gray-400 dark:placeholder-gray-700`}
                      placeholder="WRITE YOUR INQUIRY..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-2 uppercase">Required</p>}
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'sending'}
                    className="w-full py-4 bg-brand hover:bg-brand/90 text-white font-bold uppercase tracking-widest transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-lg dark:shadow-none"
                  >
                    {status === 'sending' ? (
                      t.contact.sending
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 mr-3" />
                        {t.contact.send}
                      </>
                    )}
                  </button>
                  
                  {status === 'error' && (
                    <div className="flex items-center text-red-500 text-xs uppercase mt-4">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      {t.contact.error}
                    </div>
                  )}
               </form>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;