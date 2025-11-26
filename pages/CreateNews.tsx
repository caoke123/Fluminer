
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const CreateNews: React.FC = () => {
  const { addNews } = useNews();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isOperator } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const schema = yup.object({
    title: yup.string().required(t.news.validation.titleRequired),
    summary: yup.string().required(t.news.validation.summaryRequired),
    content: yup.string().required(t.news.validation.contentRequired),
    image: yup.string().url(t.news.validation.invalidImageUrl).required(t.news.validation.imageRequired),
    author: yup.string().required(t.news.validation.authorRequired),
  }).required();

  type FormData = yup.InferType<typeof schema>;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: FormData) => {
    // 检查权限
    if (!isOperator) {
      alert('只有运营人员可以发布新闻');
      return;
    }

    setIsSubmitting(true);
    try {
      await addNews({
        title: data.title,
        summary: data.summary,
        content: data.content,
        image: data.image,
        author: data.author
      });
      setIsSubmitting(false);
      navigate('/news');
    } catch (error) {
      setIsSubmitting(false);
      console.error('发布失败:', error);
      alert('发布失败，请重试');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto px-4 max-w-3xl">
        <button onClick={() => navigate('/news')} className="flex items-center text-gray-500 hover:text-brand mb-8 uppercase text-xs font-bold tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to News
        </button>

        <div className="bg-white dark:bg-[#0F0F0F] border border-gray-200 dark:border-[#262626] rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 border-b border-gray-200 dark:border-[#262626]">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">{t.news.publishTitle}</h1>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-brand uppercase tracking-widest">{t.news.form.title}</label>
                <input 
                  {...register('title')}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-[#262626] px-4 py-3 rounded-lg focus:outline-none focus:border-brand text-gray-900 dark:text-white"
                />
                {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-brand uppercase tracking-widest">{t.news.form.author}</label>
                <input 
                  {...register('author')}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-[#262626] px-4 py-3 rounded-lg focus:outline-none focus:border-brand text-gray-900 dark:text-white"
                />
                {errors.author && <p className="text-red-500 text-xs">{errors.author.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-brand uppercase tracking-widest">{t.news.form.image}</label>
              <div className="relative">
                <ImageIcon className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                <input 
                  {...register('image')}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-[#262626] pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:border-brand text-gray-900 dark:text-white"
                />
              </div>
              {errors.image && <p className="text-red-500 text-xs">{errors.image.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-brand uppercase tracking-widest">{t.news.form.summary}</label>
              <textarea 
                {...register('summary')}
                rows={3}
                className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-[#262626] px-4 py-3 rounded-lg focus:outline-none focus:border-brand resize-none text-gray-900 dark:text-white"
              />
              {errors.summary && <p className="text-red-500 text-xs">{errors.summary.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-brand uppercase tracking-widest">{t.news.form.content}</label>
              <textarea 
                {...register('content')}
                rows={10}
                className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-[#262626] px-4 py-3 rounded-lg focus:outline-none focus:border-brand text-gray-900 dark:text-white"
              />
              {errors.content && <p className="text-red-500 text-xs">{errors.content.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-brand hover:bg-brand-dark text-white font-bold uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center disabled:opacity-50"
            >
              {isSubmitting ? (
                t.news.status.publishing
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  {t.news.form.submit}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateNews;
