import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Header */}
      <header className="landing-header">
        <div className="logo">SAFETALK</div>
        <nav className="nav-menu">
          <a href="#home">الرئيسية</a>
          <a href="#features">المميزات</a>
          <a href="#about">من نحن</a>
          <a href="#contact">تواصل معنا</a>
        </nav>
        <button className="btn-signup" onClick={() => navigate('/signup')}>
          تسجيل حساب
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            اكتشف نسبة التفاعل السلبي
            <br />
            في المحادثات باستخدام
            <br />
            الذكاء الاصطناعي
          </h1>
          
          <p className="hero-description">
            منصة بتوفر لك تحليل دقيق للرسائل باستخدام تقنيات GPT المتقدمة
            لا تشارك لك بيانات مع أي طرف ثالث أو منصات إلا إذا قدمت بلاغ رسمي
            لفهم المستخدمة وتحتاجها بشكل رسمي من برنامج
          </p>

          <button 
            className="btn-start"
            onClick={() => navigate('/login')}
          >
            ابدأ الآن
          </button>

          <div className="stats">
            <div className="stat-item">
              <h3>73%</h3>
              <p>نسبة الخطر المتوسط</p>
            </div>
            <div className="stat-item">
              <h3>30%</h3>
              <p>غير غير خطر</p>
            </div>
            <div className="stat-item">
              <h3>1%</h3>
              <p>غير غير خطر</p>
            </div>
            <div className="stat-item">
              <h3>20%</h3>
              <p>غير غير خطر</p>
            </div>
            <div className="stat-item">
              <h3>10%</h3>
              <p>غير غير خطر</p>
            </div>
          </div>

          <button className="btn-feedback">
            احتاجات قياسات واحصائيات إضافية
          </button>
        </div>

        <div className="hero-image">
          <div className="gradient-circle"></div>
        </div>
      </section>
    </div>
  );
}

export default Landing;