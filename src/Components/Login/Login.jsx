import React, { useState } from 'react';
import './Login.css';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = ({ isOpen, onClose, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth() || {};
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameFromEmail = formData.email ? formData.email.split('@')[0] : 'User';

    // Admin credential check
    const isAdmin = formData.email === 'admin@gmail.com' && formData.password === 'admin';

    if (isAdmin) {
      if (login) {
        login(
          { email: formData.email, name: nameFromEmail, role: 'admin' },
          formData.rememberMe
        );
      }
      onClose();
      navigate('/admin');
      return;
    }

    // Only allow login for registered users
    try {
      const raw = localStorage.getItem('registered_users');
      const users = raw ? JSON.parse(raw) : [];
      const user = users.find(u => (u.email || '').toLowerCase() === formData.email.toLowerCase());
      if (!user || user.password !== formData.password) {
        alert('Invalid credentials. Please sign up or check your password.');
        return;
      }

      if (login) {
        login(
          { email: formData.email, name: nameFromEmail, role: 'user' },
          formData.rememberMe
        );
      }

      onClose();
    } catch {
      alert('Unable to verify user. Please sign up again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          ×
        </button>
       
        <h2 className="popup-title">Login</h2>
       
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-groups">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              className="form-input"
              required
            />
          </div>

          <div className="form-groups">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="form-input"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="form-groups checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                className="checkbox-input"
              />
              <span className="checkbox-text">Remember me?</span>
            </label>
          </div>

          <button type="submit" className="submit-button">
            Login
          </button>
        </form>

        <div className="popup-links">
          <a href="#" className="forgot-password-link">Forget Password?</a>
          <p className="switch-form">
            Don't have an account?
            <button
              type="button"
              className="switch-link"
              onClick={onSwitchToSignup}
            >
              SignUp
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
