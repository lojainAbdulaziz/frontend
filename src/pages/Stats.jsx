import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Stats.css';

function Stats() {
  const { uploadId } = useParams();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, [uploadId]);

  const fetchStats = async () => {
    try {
      const response = await api.get(`/stats/${uploadId}`);
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'حدث خطأ في جلب الإحصائيات');
    } finally {
      setLoading(false);
    }
  };

  const getColor = (label) => {
    const colors = {
      'غير خطر': '#10b981',
      'غير خطر قليلا': '#84cc16',
      'محايد': '#f59e0b',
      'خطر متوسط': '#f97316',
      'خطر عالي': '#ef4444'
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

  if (error) {
    return (
      <div className="stats-container">
        <div className="error-message">{error}</div>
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
            onClick={() => navigate(`/results/${uploadId}`)}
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
          إجمالي الرسائل: {stats?.total_messages || 0}
        </p>

        <div className="charts-grid">
          {stats?.distribution && Object.entries(stats.distribution).map(([label, percentage]) => (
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
            onClick={() => navigate(`/results/${uploadId}`)}
          >
            عرض تفاصيل الرسائل
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/upload')}
          >
            تحليل ملف جديد
          </button>
        </div>
      </div>
    </div>
  );
}

export default Stats;
