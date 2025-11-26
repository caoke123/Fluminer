
import React from 'react';
import { Mail, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white dark:bg-[#0F0F0F] border-t border-gray-200 dark:border-[#262626] pt-12 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              FLU<span className="text-brand">MINER</span>
            </span>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {t.home.heroSubtitle}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-gray-900 dark:text-white font-semibold">Links</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/#/products" className="hover:text-brand transition-colors">{t.nav.products}</a></li>
              <li><a href="/#/news" className="hover:text-brand transition-colors">{t.nav.news}</a></li>
              <li><a href="/#/about" className="hover:text-brand transition-colors">{t.nav.about}</a></li>
              <li><a href="/#/contact" className="hover:text-brand transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-gray-900 dark:text-white font-semibold">{t.nav.contact}</h3>
            <div className="space-y-3">
              <a href="mailto:sales@fluminer.com" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-brand transition-colors">
                <Mail className="w-5 h-5" />
                <span>sales@fluminer.com</span>
              </a>
              <a href="https://t.me/fluminerofficial" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-brand transition-colors">
                <Send className="w-5 h-5" />
                <span>@fluminerofficial</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-[#262626] text-center text-gray-500 dark:text-gray-600 text-sm">
          © {new Date().getFullYear()} Fluminer. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
