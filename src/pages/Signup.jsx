import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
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
    
    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
     const response = await api.post('/signup', {
  email: formData.email,
  password: formData.password
});

      if (response.data.idToken) {
  localStorage.setItem('token', response.data.idToken);
  localStorage.setItem('user', JSON.stringify({
    email: response.data.email,
    uid: response.data.localId
  }));
  navigate('/dashboard');
}
    } catch (err) {
  const detail = err.response?.data?.detail;
  setError(typeof detail === 'string' ? detail : 'حدث خطأ في التسجيل');
}
 finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo-section">
          <div className="logo">SAFETALK</div>
        </div>

        <h2 className="auth-title">إنشاء حساب</h2>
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

          <div className="form-group">
            <label>تأكيد كلمة المرور</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="أعد إدخال كلمة المرور"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'جاري التسجيل...' : 'انشاء حساب'}
          </button>
        </form>

        <p className="auth-footer">
          لديك حساب بالفعل؟{' '}
          <span onClick={() => navigate('/login')} className="link">
            تسجيل الدخول
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;