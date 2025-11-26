import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] flex items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-md mx-auto">
          <h1 className="text-9xl font-bold text-brand mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">页面未找到</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            抱歉，您访问的页面不存在或已被移动。
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-brand hover:bg-brand-dark text-white font-bold uppercase tracking-widest text-xs rounded-lg transition-colors shadow-lg"
          >
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;