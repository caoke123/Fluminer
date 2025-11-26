
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Globe, Cpu, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout, isOperator } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/products', label: t.nav.products },
    { to: '/news', label: t.nav.news },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-[#050505]/90 backdrop-blur-md border-b border-gray-200 dark:border-[#262626] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex items-center space-x-2 group">
            <Cpu className="w-8 h-8 text-brand group-hover:rotate-90 transition-transform duration-500" />
            <span className="text-xl font-bold tracking-wider text-gray-900 dark:text-white">
              FLU<span className="text-brand">MINER</span>
            </span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium uppercase tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-brand' : 'text-gray-600 dark:text-gray-400 hover:text-brand dark:hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-gray-800 pl-6">
              {/* 用户认证区域 */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {user?.username}
                  </span>
                  <button
                    onClick={logout}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#00D4FF] transition-colors"
                  >
                    {t.auth.logout}
                  </button>
                </div>
              ) : (
                <NavLink
                to="/login"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#00D4FF] transition-colors"
              >
                {t.auth.login}
              </NavLink>
              )}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="text-gray-500 hover:text-brand dark:text-gray-400 dark:hover:text-brand transition-colors p-1"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Lang Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 text-gray-500 hover:text-brand dark:text-gray-400 dark:hover:text-brand transition-colors rounded-lg px-2 py-1"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs font-mono font-bold uppercase">{language}</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="text-gray-500 dark:text-gray-400"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-900 dark:text-gray-300 hover:text-brand p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#0F0F0F] border-b border-gray-200 dark:border-[#262626] overflow-hidden shadow-xl"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 text-base font-bold uppercase tracking-wider rounded-lg ${
                      isActive
                        ? 'text-brand bg-brand/10'
                        : 'text-gray-600 dark:text-gray-300 hover:text-brand dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#1A1A1A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="w-full text-left flex items-center space-x-2 px-3 py-3 text-gray-600 dark:text-gray-300 hover:text-brand border-t border-gray-100 dark:border-[#262626] mt-2"
              >
                <Globe className="w-5 h-5" />
                <span className="uppercase font-bold">{language === 'en' ? 'English' : '中文'}</span>
              </button>
              
              {/* 移动端登录/登出 */}
              {isAuthenticated ? (
                <div className="px-3 py-3 border-t border-gray-100 dark:border-[#262626]">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-300 font-bold">{user?.username}</span>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#00D4FF] transition-colors"
                    >
                      {t.auth.logout}
                    </button>
                  </div>
                </div>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-sm text-gray-600 dark:text-gray-400 hover:text-[#00D4FF] rounded-lg hover:bg-gray-100 dark:hover:bg-[#1A1A1A] border-t border-gray-100 dark:border-[#262626] mt-2"
                >
                  {t.auth.login}
                </NavLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
