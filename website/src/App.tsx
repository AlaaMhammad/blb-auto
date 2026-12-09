import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';
import { BlogArticle } from './components/BlogArticle';
import { ContactPage } from './components/ContactPage';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = 'BLB AUTO - ترتيب ملفات رقمية للشركات ✨';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة - استخدام اللوجو
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = new URL('figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png', import.meta.url).href;
  document.head.appendChild(link);
  
  // إضافة Apple Touch Icon
  const appleLink = document.createElement('link');
  appleLink.rel = 'apple-touch-icon';
  appleLink.href = new URL('figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png', import.meta.url).href;
  document.head.appendChild(appleLink);
}

type ViewType = 'landing' | 'blog' | 'article' | 'contact' | 'login' | 'forgotPassword' | 'signUp';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [selectedArticleId, setSelectedArticleId] = useState<number>(1);

  // Show Login Screen
  if (currentView === 'login') {
    return (
      <LoginScreen 
        onBack={() => setCurrentView('landing')}
        onForgotPassword={() => setCurrentView('forgotPassword')}
        onSignUp={() => setCurrentView('signUp')}
      />
    );
  }

  // Show Forgot Password
  if (currentView === 'forgotPassword') {
    return (
      <ForgotPassword onBack={() => setCurrentView('login')} />
    );
  }

  // Show Sign Up
  if (currentView === 'signUp') {
    return (
      <SignUp onBack={() => setCurrentView('login')} />
    );
  }

  // Show Landing Page
  if (currentView === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => {
          // يمكن توجيه المستخدم لصفحة خارجية أو نموذج تواصل
          window.scrollTo({ top: document.getElementById('download')?.offsetTop || 0, behavior: 'smooth' });
        }}
        onBlog={() => setCurrentView('blog')}
        onContact={() => setCurrentView('contact')}
        onLogin={() => setCurrentView('login')}
      />
    );
  }

  // Show Blog
  if (currentView === 'blog') {
    return (
      <BlogPage 
        onBack={() => setCurrentView('landing')}
        onArticle={(id) => {
          setSelectedArticleId(id);
          setCurrentView('article');
        }}
      />
    );
  }

  // Show Blog Article
  if (currentView === 'article') {
    return (
      <BlogArticle 
        articleId={selectedArticleId}
        onBack={() => setCurrentView('blog')}
      />
    );
  }

  // Show Contact Page
  if (currentView === 'contact') {
    return (
      <ContactPage 
        onBack={() => setCurrentView('landing')}
      />
    );
  }

  return null;
}