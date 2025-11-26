-- Supabase 数据库初始化脚本 - 分步骤版本
-- 请按顺序执行这些SQL语句

-- ============= 第一步：创建表结构 =============
-- 删除已存在的表（如果存在）
DROP TABLE IF EXISTS news CASCADE;

-- 创建新闻表
CREATE TABLE news (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  image TEXT NOT NULL,
  author TEXT NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 验证表结构是否正确创建
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'news' 
ORDER BY ordinal_position;

-- ============= 第二步：启用行级安全 =============
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- ============= 第三步：创建访问策略 =============
-- 策略1：允许所有用户读取新闻
CREATE POLICY "Allow public read" ON news
  FOR SELECT USING (true);

-- 策略2：只允许认证用户创建新闻
CREATE POLICY "Allow authenticated insert" ON news
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 策略3：只允许认证用户更新新闻
CREATE POLICY "Allow authenticated update" ON news
  FOR UPDATE USING (auth.role() = 'authenticated');

-- 策略4：只允许认证用户删除新闻
CREATE POLICY "Allow authenticated delete" ON news
  FOR DELETE USING (auth.role() = 'authenticated');

-- ============= 第四步：添加测试数据 =============
INSERT INTO news (title, summary, content, image, author) VALUES
('Fluminer发布革命性静音矿机', '全球首款集成HiFi音响的加密货币矿机正式发布', 'Fluminer今日宣布推出其革命性的静音矿机产品线，将加密货币挖矿与高品质音响系统完美结合。这款创新设备不仅具备强大的挖矿能力，还集成了专业级HiFi音响系统，为用户带来前所未有的挖矿体验。', 'https://images.unsplash.com/photo-1589561253893-5c8b12a2b9?w=800', '官方编辑'),
('L1 Pro性能测试报告发布', '最新性能测试显示L1 Pro在能效比方面领先同类产品', '根据最新的独立测试报告，FLUMINER-L1 Pro在能效比方面表现卓越，整机功耗仅1400W的情况下实现了6 GH/s的强劲算力，成为市场上最具竞争力的挖矿设备之一。', 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800', '技术团队'),
('FLUMINER-T3即将上市', '第三代静音矿机即将发布，性能提升50%', '据内部消息透露，FLUMINER-T3作为第三代静音矿机产品，将在性能、能效和静音效果方面实现重大突破。预计将在下月正式发布。', 'https://images.unsplash.com/photo-1591488320448-6113a2c51767?w=800', '产品团队');

-- ============= 第五步：验证数据 =============
-- 检查总记录数
SELECT COUNT(*) as total_news FROM news;

-- 查看最新的3条新闻
SELECT id, title, author, created_at FROM news ORDER BY created_at DESC LIMIT 3;

-- 检查表结构
SELECT table_name, column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'news' 
ORDER BY ordinal_position;