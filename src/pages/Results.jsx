import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Results.css';

function Results() {
  const { uploadId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // بيانات تجريبية
  const mockResults = [
    {
      id: '1',
      sender: 'أحمد محمد',
      message: 'يا غبي ما تفهم شي',
      prediction: { label: 'شتائم/سب', reason: 'يحتوي على ألفاظ مسيئة' }
    },
    {
      id: '2',
      sender: 'سارة علي',
      message: 'بكسر راسك إذا ما سويت اللي قلت لك',
      prediction: { label: 'تهديد مباشر', reason: 'تهديد صريح بالعنف' }
    },
    {
      id: '3',
      sender: 'خالد عبدالله',
      message: 'مرحبا كيف حالك؟',
      prediction: { label: 'عادي', reason: 'رسالة عادية بدون محتوى ضار' }
    },
    {
      id: '4',
      sender: 'فاطمة حسن',
      message: 'شكلك زيادة شوي، روح مارس رياضة',
      prediction: { label: 'سخرية من الشكل (Body Shaming)', reason: 'سخرية من المظهر الجسدي' }
    },
    {
      id: '5',
      sender: 'محمد عمر',
      message: 'القبيلة حقتكم ما تسوى شي',
      prediction: { label: 'عنصرية/قبلية', reason: 'تحقير على أساس قبلي' }
    },
    {
      id: '6',
      sender: 'نورة سعد',
      message: 'شكراً على المساعدة',
      prediction: { label: 'عادي', reason: 'رسالة شكر عادية' }
    },
    {
      id: '7',
      sender: 'عبدالرحمن',
      message: 'يا حمار ما فهمت علي',
      prediction: { label: 'شتائم/سب', reason: 'استخدام ألفاظ مهينة' }
    },
    {
      id: '8',
      sender: 'ريم',
      message: 'ممكن تساعدني في الواجب؟',
      prediction: { label: 'عادي', reason: 'طلب مساعدة عادي' }
    }
  ];

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const getColor = (label) => {
    const colors = {
      'شتائم/سب': '#ef4444',
      'تهديد مباشر': '#dc2626',
      'عنصرية/قبلية': '#f97316',
      'سخرية من الشكل (Body Shaming)': '#f59e0b',
      'عادي': '#10b981'
    };
    return colors[label] || '#6366f1';
  };

  const filteredResults = filter === 'all' 
    ? mockResults 
    : mockResults.filter(r => r.prediction.label === filter);

  if (loading) {
    return (
      <div className="results-container">
        <div className="loading">جاري تحميل النتائج...</div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <header className="results-header">
        <div className="logo" onClick={() => navigate('/dashboard')}>
          SAFETALK
        </div>
        <div className="header-buttons">
          <button 
            className="btn-stats"
            onClick={() => navigate(`/stats/${uploadId || 'test-123'}`)}
          >
            عرض الإحصائيات
          </button>
          <button 
            className="btn-back"
            onClick={() => navigate('/dashboard')}
          >
            العودة للوحة التحكم
          </button>
        </div>
      </header>

      <div className="results-content">
        <h1 className="results-title">النتائج التفصيلية</h1>
        <p className="results-subtitle">
          عدد الرسائل: {filteredResults.length}
        </p>

        <div className="filter-section">
          <button 
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('all')}
          >
            الكل
          </button>
          <button 
            className={filter === 'شتائم/سب' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('شتائم/سب')}
          >
            شتائم/سب
          </button>
          <button 
            className={filter === 'تهديد مباشر' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('تهديد مباشر')}
          >
            تهديد مباشر
          </button>
          <button 
            className={filter === 'عنصرية/قبلية' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('عنصرية/قبلية')}
          >
            عنصرية/قبلية
          </button>
          <button 
            className={filter === 'سخرية من الشكل (Body Shaming)' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('سخرية من الشكل (Body Shaming)')}
          >
            Body Shaming
          </button>
          <button 
            className={filter === 'عادي' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('عادي')}
          >
            عادي
          </button>
        </div>

        <div className="messages-list">
          {filteredResults.map((result) => (
            <div key={result.id} className="message-card">
              <div className="message-header">
                <span className="sender-name">{result.sender}</span>
                <span 
                  className="message-label"
                  style={{ 
                    background: getColor(result.prediction.label),
                    color: 'white'
                  }}
                >
                  {result.prediction.label}
                </span>
              </div>
              <p className="message-text">{result.message}</p>
              {result.prediction.reason && (
                <p className="message-reason">
                  💡 السبب: {result.prediction.reason}
                </p>
              )}
            </div>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="no-results">
            لا توجد رسائل مطابقة للفلتر المحدد
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;