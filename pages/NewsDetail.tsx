
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { useLanguage } from '../contexts/LanguageContext';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { news } = useNews();
  const { t } = useLanguage();

  const post = news.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white">
        <h2 className="text-2xl font-bold mb-4">{t.news.detail.articleNotFound}</h2>
        <Link to="/news" className="text-brand hover:underline">{t.news.detail.backToNews}</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <article className="container mx-auto px-4 max-w-4xl">
        <Link to="/news" className="inline-flex items-center text-gray-500 hover:text-brand mb-8 transition-colors uppercase text-xs font-bold tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.news.detail.backToNews}
        </Link>

        <header className="mb-12">
          <div className="flex items-center space-x-6 text-sm font-mono text-gray-500 dark:text-gray-400 mb-6">
             <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {post.date}</span>
             <span className="flex items-center"><User className="w-4 h-4 mr-2" /> {post.author}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-8">
            {post.title}
          </h1>
          <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mb-12">
             <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed font-light">
          {/* Simple paragraph splitting for demo, normally would use a markdown parser */}
          {post.content.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-6">{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-[#262626] flex justify-between items-center">
           <Link to="/news" className="font-bold text-brand uppercase text-sm tracking-widest hover:text-brand-dark">
             {t.news.detail.readNext}
           </Link>
           <button className="flex items-center space-x-2 text-gray-500 hover:text-brand transition-colors">
             <Share2 className="w-5 h-5" />
             <span className="text-xs font-bold uppercase tracking-wider">{t.news.detail.share}</span>
           </button>
        </div>
      </article>
    </div>
  );
};

export default NewsDetail;
