import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ArrowLeft, Save, Image as ImageIcon, Trash2 } from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const EditNews: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { news, updateNews, deleteNews } = useNews();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isOperator } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [newsItem, setNewsItem] = useState<any>(null);

  const schema = yup.object({
    title: yup.string().required(t.news.validation.titleRequired),
    summary: yup.string().required(t.news.validation.summaryRequired),
    content: yup.string().required(t.news.validation.contentRequired),
    image: yup.string().url(t.news.validation.invalidImageUrl).required(t.news.validation.imageRequired),
    author: yup.string().required(t.news.validation.authorRequired),
  }).required();

  type FormData = yup.InferType<typeof schema>;

  const { register, handleSubmit, formState: { errors }, setValue, reset } = useForm({
    resolver: yupResolver(schema)
  });

  useEffect(() => {
    if (!isOperator) {
      alert('只有运营人员可以编辑新闻');
      navigate('/news');
      return;
    }

    const item = news.find(n => n.id === id);
    if (!item) {
      alert('新闻未找到');
      navigate('/news');
      return;
    }

    setNewsItem(item);
    reset({
      title: item.title,
      summary: item.summary,
      content: item.content,
      image: item.image,
      author: item.author
    });
  }, [id, news, isOperator, navigate, reset]);

  const onSubmit = async (data: FormData) => {
    if (!id || !isOperator) {
      alert('没有权限');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateNews(id, {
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
      console.error('更新失败:', error);
      alert('更新失败，请重试');
    }
  };

  const handleDelete = async () => {
    if (!id || !isOperator) {
      alert('没有权限');
      return;
    }

    if (!window.confirm('确定要删除这篇新闻吗？此操作无法撤销。')) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteNews(id);
      navigate('/news');
    } catch (error) {
      setIsDeleting(false);
      console.error('删除失败:', error);
      alert('删除失败，请重试');
    }
  };

  if (!newsItem) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/news" 
            className="flex items-center text-gray-500 hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t.news.detail.backToNews}
          </Link>
          
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {isDeleting ? '删除中...' : '删除'}
          </button>
        </div>

        <div className="bg-white dark:bg-[#0F0F0F] rounded-3xl p-8 md:p-12 shadow-xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
            {t.news.publishTitle}
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.news.form.title}
              </label>
              <input
                {...register('title')}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                placeholder="输入文章标题"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.news.form.summary}
              </label>
              <textarea
                {...register('summary')}
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none"
                placeholder="简要描述文章内容"
              />
              {errors.summary && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.summary.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.news.form.content}
              </label>
              <textarea
                {...register('content')}
                rows={10}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none font-mono"
                placeholder="文章正文内容"
              />
              {errors.content && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.content.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.news.form.image}
              </label>
              <input
                {...register('image')}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                placeholder="https://example.com/image.jpg"
              />
              {errors.image && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.image.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.news.form.author}
              </label>
              <input
                {...register('author')}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262626] rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                placeholder="作者名称"
              />
              {errors.author && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.author.message}</p>
              )}
            </div>

            <div className="flex justify-end space-x-4">
              <Link
                to="/news"
                className="px-6 py-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              >
                取消
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-brand hover:bg-brand-dark text-white font-bold uppercase tracking-widest text-xs rounded-lg transition-colors flex items-center shadow-lg disabled:opacity-50"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSubmitting ? '更新中...' : '更新文章'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditNews;