
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NewsPost } from '../types';
import { INITIAL_NEWS } from '../constants';
import { useAuth } from './AuthContext';
import { supabase, isSupabaseEnabled } from '../lib/supabase';

interface NewsContextType {
  news: NewsPost[];
  addNews: (post: Omit<NewsPost, 'id' | 'date'>) => Promise<void>;
  updateNews: (id: string, post: Partial<NewsPost>) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
  getLatestNews: (limit?: number) => NewsPost[];
  loading: boolean;
  error: string | null;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const NewsProvider = ({ children }: { children: ReactNode }) => {
  const { isOperator } = useAuth();
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load news from Supabase or local storage
  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    setError(null);

    try {
      if (isSupabaseEnabled() && supabase) {
        // Try to load from Supabase
        const { data, error: supabaseError } = await supabase
          .from('news')
          .select('*')
          .order('created_at', { ascending: false });

        if (supabaseError) {
          console.error('Supabase error:', supabaseError);
          throw supabaseError;
        }

        if (data && data.length > 0) {
          // Transform Supabase data to match our NewsPost type
          const transformedData = data.map(item => ({
            id: item.id,
            title: item.title,
            summary: item.summary,
            content: item.content,
            image: item.image,
            author: item.author,
            date: item.date || item.created_at?.split('T')[0] || new Date().toISOString().split('T')[0]
          }));
          setNews(transformedData);
        } else {
          // If no data in Supabase, use initial data
          setNews(INITIAL_NEWS);
        }
      } else {
        // Fallback to local storage
        loadFromLocalStorage();
      }
    } catch (err) {
      console.error('Failed to load from Supabase, falling back to local storage:', err);
      loadFromLocalStorage();
    } finally {
      setLoading(false);
    }
  };

  const loadFromLocalStorage = () => {
    const savedNews = localStorage.getItem('fluminer_news');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    } else {
      setNews(INITIAL_NEWS);
    }
  };

  const addNews = async (post: Omit<NewsPost, 'id' | 'date'>) => {
    // 检查权限：只有运营人员可以发布新闻
    if (!isOperator) {
      throw new Error('只有运营人员可以发布新闻');
    }

    try {
      if (isSupabaseEnabled() && supabase) {
        // Add to Supabase
        const { data, error: supabaseError } = await supabase
          .from('news')
          .insert([{
            title: post.title,
            summary: post.summary,
            content: post.content,
            image: post.image,
            author: post.author,
            date: new Date().toISOString().split('T')[0]
          }])
          .select()
          .single();

        if (supabaseError) {
          throw supabaseError;
        }

        if (data) {
          // Reload news from database
          await loadNews();
        }
      } else {
        // Fallback to local storage
        const newPost: NewsPost = {
          ...post,
          id: Date.now().toString(),
          date: new Date().toISOString().split('T')[0]
        };
        const updatedNews = [newPost, ...news];
        setNews(updatedNews);
        localStorage.setItem('fluminer_news', JSON.stringify(updatedNews));
      }
    } catch (err) {
      console.error('Failed to add news:', err);
      throw err;
    }
  };

  const updateNews = async (id: string, post: Partial<NewsPost>) => {
    if (!isOperator) {
      throw new Error('只有运营人员可以更新新闻');
    }

    try {
      if (isSupabaseEnabled() && supabase) {
        const { error: supabaseError } = await supabase
          .from('news')
          .update(post)
          .eq('id', id);

        if (supabaseError) {
          throw supabaseError;
        }

        await loadNews();
      } else {
        // Fallback to local storage
        const updatedNews = news.map(item => 
          item.id === id ? { ...item, ...post } : item
        );
        setNews(updatedNews);
        localStorage.setItem('fluminer_news', JSON.stringify(updatedNews));
      }
    } catch (err) {
      console.error('Failed to update news:', err);
      throw err;
    }
  };

  const deleteNews = async (id: string) => {
    if (!isOperator) {
      throw new Error('只有运营人员可以删除新闻');
    }

    try {
      if (isSupabaseEnabled() && supabase) {
        const { error: supabaseError } = await supabase
          .from('news')
          .delete()
          .eq('id', id);

        if (supabaseError) {
          throw supabaseError;
        }

        await loadNews();
      } else {
        // Fallback to local storage
        const updatedNews = news.filter(item => item.id !== id);
        setNews(updatedNews);
        localStorage.setItem('fluminer_news', JSON.stringify(updatedNews));
      }
    } catch (err) {
      console.error('Failed to delete news:', err);
      throw err;
    }
  };

  const getLatestNews = (limit: number = 3) => {
    return news.slice(0, limit);
  };

  return (
    <NewsContext.Provider value={{ 
      news, 
      addNews, 
      updateNews,
      deleteNews,
      getLatestNews,
      loading,
      error 
    }}>
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => {
  const context = useContext(NewsContext);
  if (context === undefined) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};
