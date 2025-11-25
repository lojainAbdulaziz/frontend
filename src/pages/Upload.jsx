import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Stats.css';

function Stats() {
  const { uploadId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // بيانات تجريبية
  const mockStats = {
    upload_id: uploadId || "test-123",
    total_messages: 150,
    distribution: {
      'شتائم/سب': 25,
      'تهديد مباشر': 10,
      'عنصرية/قبلية': 15,
      'سخرية من الشكل (Body Shaming)': 20,
      'عادي': 30
    }
  };

  useEffect(() => {
    // محاكاة التحميل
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

  if (loading) {
    return (
      <div className="stats-container">
        <div className="loading">جاري تحميل الإحصائيات...</div>
      </div>
    );
  }

  return (
    <div className="stats-container">
      <header className="stats-header">
        <div className="logo" onClick={() => navigate('/dashboard')}>
          SAFETALK
        </div>
        <div className="header-buttons">
          <button 
            className="btn-results"
            onClick={() => navigate(`/results/${uploadId || 'test-123'}`)}
          >
            عرض النتائج التفصيلية
          </button>
          <button 
            className="btn-back"
            onClick={() => navigate('/dashboard')}
          >
            العودة للوحة التحكم
          </button>
        </div>
      </header>

      <div className="stats-content">
        <h1 className="stats-title">الإحصائيات</h1>
        <p className="stats-subtitle">
          إجمالي الرسائل: {mockStats.total_messages}
        </p>

        <div className="charts-grid">
          {Object.entries(mockStats.distribution).map(([label, percentage]) => (
            <div key={label} className="chart-card">
              <div className="circle-chart">
                <svg viewBox="0 0 36 36" className="circular-chart">
                  <path
                    className="circle-bg"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="circle"
                    stroke={getColor(label)}
                    strokeDasharray={`${percentage}, 100`}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text x="18" y="20.35" className="percentage">
                    {percentage}%
                  </text>
                </svg>
              </div>
              <h3 className="chart-label">{label}</h3>
            </div>
          ))}
        </div>

        <div className="stats-actions">
          <button 
            className="btn-primary"
            onClick={() => navigate(`/results/${uploadId || 'test-123'}`)}
          >
            عرض تفاصيل الرسائل
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/dashboard')}
          >
            العودة للوحة التحكم
          </button>
        </div>
      </div>
    </div>
  );
}

export default Stats;