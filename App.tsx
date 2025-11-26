
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import CreateNews from './pages/CreateNews';
import EditNews from './pages/EditNews';
import SupabaseTest from './pages/SupabaseTest';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NewsProvider } from './contexts/NewsContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 受保护的路由组件
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isOperator } = useAuth();
  
  if (!isOperator) {
    // 如果不是运营人员，重定向到登录页面
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AuthProvider>
          <NewsProvider>
            <Router>
              <ScrollToTop />
              <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white font-sans transition-colors duration-300 selection:bg-brand selection:text-white">
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/news/create" element={
                      <ProtectedRoute>
                        <CreateNews />
                      </ProtectedRoute>
                    } />
                    <Route path="/news/edit/:id" element={
                      <ProtectedRoute>
                        <EditNews />
                      </ProtectedRoute>
                    } />
                    <Route path="/news/:id" element={<NewsDetail />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/supabase-test" element={<SupabaseTest />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    {/* 404页面 - 必须放在最后 */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </Router>
          </NewsProvider>
        </AuthProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
};

export default App;
