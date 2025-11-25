import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/login', formData);

      if (response.data.idToken) {
  localStorage.setItem('token', response.data.idToken);
  localStorage.setItem('user', JSON.stringify({
    email: response.data.email,
    uid: response.data.localId
  }));
  navigate('/dashboard');
}
    } catch (err) {
      setError(err.response?.data?.detail || 'خطأ في البريد أو كلمة المرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo-section">
          <div className="logo">SAFETALK</div>
        </div>

        <h2 className="auth-title">تسجيل الدخول</h2>
        <p className="auth-subtitle">أدخل معلوماتك</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ادخل بريدك"
              required
            />
          </div>

          <div className="form-group">
            <label>كلمة المرور</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="ادخل كلمة المرور"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'جاري الدخول...' : 'تسجيل'}
          </button>
        </form>

        <p className="auth-footer">
          ليس لديك حساب؟{' '}
          <span onClick={() => navigate('/signup')} className="link">
            إنشاء حساب جديد
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;