# Supabase 数据库配置

## ✅ 环境变量已配置

你的Supabase配置已经完成：
- **项目URL**: `https://oyipedlqyejjuihytquk.supabase.co`
- **匿名密钥**: `sb_publishable_nTbjKwl5uOgItEiFDiKrYQ_wOetpA4J`

## 🔧 数据库表创建步骤

### 步骤1：访问Supabase控制台
1. 访问 [https://app.supabase.com](https://app.supabase.com)
2. 登录你的账户
3. 选择项目：`oyipedlqyejjuihytquk`

### 步骤2：创建news表
1. 在左侧菜单点击 **"SQL Editor"**
2. 复制下面的SQL语句
3. 粘贴到SQL编辑器中
4. 点击 **"RUN"** 按钮执行

## 数据库表结构

在Supabase控制台中执行以下SQL语句创建新闻表：

```sql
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

-- 启用行级安全
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许所有用户读取新闻
CREATE POLICY "Allow public read" ON news
  FOR SELECT USING (true);

-- 创建策略：只允许认证用户创建新闻（需要运营人员权限）
CREATE POLICY "Allow authenticated insert" ON news
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 创建策略：只允许认证用户更新新闻
CREATE POLICY "Allow authenticated update" ON news
  FOR UPDATE USING (auth.role() = 'authenticated');

-- 创建策略：只允许认证用户删除新闻
CREATE POLICY "Allow authenticated delete" ON news
  FOR DELETE USING (auth.role() = 'authenticated');
```

## 功能特性

- ✅ 使用Supabase作为后端数据库
- ✅ 支持完整的CRUD操作（增删改查）
- ✅ 权限控制（只有运营人员可以发布新闻）
- ✅ 自动回退到本地存储（当Supabase不可用时）
- ✅ 实时数据同步

## 测试数据

可以添加一些测试数据：

```sql
INSERT INTO news (title, summary, content, image, author) VALUES
('Fluminer发布革命性静音矿机', '全球首款集成HiFi音响的加密货币矿机正式发布', '详细内容...', 'https://example.com/image1.jpg', '官方编辑'),
('L1 Pro性能测试报告', '最新性能测试显示L1 Pro在能效比方面领先同类产品', '详细内容...', 'https://example.com/image2.jpg', '技术团队');
```