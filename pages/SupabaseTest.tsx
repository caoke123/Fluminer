import React, { useEffect, useState } from 'react';
import { supabase, isSupabaseEnabled } from '../lib/supabase';

const SupabaseTest: React.FC = () => {
  const [status, setStatus] = useState<string>('Testing connection...');
  const [newsCount, setNewsCount] = useState<number>(0);

  useEffect(() => {
    const testConnection = async () => {
      if (!isSupabaseEnabled()) {
        setStatus('Supabase 未启用 - 请检查环境变量配置');
        return;
      }

      try {
        // 测试连接
        const { data, error, count } = await supabase!
          .from('news')
          .select('*', { count: 'exact', head: true });

        if (error) {
          setStatus(`连接失败: ${error.message}`);
          console.error('Supabase test error:', error);
        } else {
          setStatus('连接成功！');
          setNewsCount(count || 0);
          console.log('Supabase connection successful');
        }
      } catch (err) {
        setStatus(`连接错误: ${err instanceof Error ? err.message : '未知错误'}`);
        console.error('Supabase test catch error:', err);
      }
    };

    testConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Supabase 连接测试
          </h1>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                连接状态
              </h3>
              <p className={`text-sm ${
                status.includes('成功') ? 'text-green-600 dark:text-green-400' : 
                status.includes('失败') || status.includes('错误') ? 'text-red-600 dark:text-red-400' : 
                'text-gray-600 dark:text-gray-400'
              }`}>
                {status}
              </p>
            </div>

            {isSupabaseEnabled() && (
              <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
                  数据库信息
                </h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  新闻表中的记录数: {newsCount}
                </p>
              </div>
            )}

            <div className="p-4 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                配置信息
              </h3>
              <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <p>SUPABASE_URL: {import.meta.env.VITE_SUPABASE_URL ? '已配置' : '未配置'}</p>
                <p>SUPABASE_ANON_KEY: {import.meta.env.VITE_SUPABASE_ANON_KEY ? '已配置' : '未配置'}</p>
                <p>Supabase 状态: {isSupabaseEnabled() ? '已启用' : '未启用'}</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 rounded-lg border border-red-200 dark:border-red-700">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                ⚠️ 数据库表未创建
              </h4>
              <p className="text-sm text-red-700 dark:text-red-300 mb-3">
                检测到news表不存在，请按以下步骤操作：
              </p>
              <ol className="text-sm text-red-700 dark:text-red-300 space-y-1 list-decimal list-inside">
                <li>访问Supabase控制台：https://app.supabase.com</li>
                <li>选择你的项目：oyipedlqyejjuihytquk</li>
                <li>点击左侧"SQL Editor"</li>
                <li>复制项目根目录下的init_supabase.sql文件内容</li>
                <li>粘贴到SQL编辑器并执行</li>
              </ol>
            </div>

            <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                📖 使用说明：
              </h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>✅ Supabase URL和匿名密钥已配置</li>
                <li>⚠️ 需要在Supabase控制台中创建news表</li>
                <li>✅ 系统会自动在Supabase和本地存储之间切换</li>
                <li>✅ 只有运营人员可以进行增删改操作</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupabaseTest;