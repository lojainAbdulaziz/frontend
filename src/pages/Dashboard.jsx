import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{"email":""}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="logo">SAFETALK</div>
        <nav className="nav-menu">
          <a href="#home">الرئيسية</a>
          <a href="#features">المميزات</a>
          <a href="#about">من نحن</a>
          <a href="#contact">تواصل معنا</a>
        </nav>
        <div className="user-section">
          <span className="user-email">{user?.email || 'مستخدم'}</span>
          <button className="btn-logout" onClick={handleLogout}>
            تسجيل خروج
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <h1 className="welcome-title">مرحباً بك في SafeTalk</h1>
        <p className="welcome-subtitle">ارفع ملف محادثات WhatsApp الخاص بك للبدء في التحليل</p>

        <div className="upload-section">
          <div className="upload-card">
            <div className="upload-icon">📁</div>
            <h3>ارفع ملف المحادثات</h3>
            <p>قم برفع ملف ZIP يحتوي على محادثات WhatsApp بصيغة JSON</p>
            <button 
              className="btn-upload"
              onClick={() => navigate('/upload')}
            >
              رفع الملف
            </button>
          </div>
        </div>

        <div className="instructions">
          <h2>كيفية الاستخدام:</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>تصدير المحادثات</h4>
                <p>افتح WhatsApp واختر المحادثة، ثم اضغط على القائمة واختر "تصدير المحادثة"</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>رفع الملف</h4>
                <p>ارفع ملف ZIP الذي يحتوي على ملفات JSON للمحادثات</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>عرض النتائج</h4>
                <p>شاهد تحليل الرسائل والإحصائيات التفصيلية</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;