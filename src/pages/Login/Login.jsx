import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Login.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogin = (role) => {
    login(role);
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card card">
        <div className="login-header">
          <div className="login-logo">Z</div>
          <h1>Welcome to Zent</h1>
          <p className="text-gray-500">Premium Freelancer Team & Business Management</p>
        </div>

        <div className="login-form">
          <div className="form-group">
            <label className="text-sm font-medium">Email address</label>
            <input type="email" className="input" placeholder="name@company.com" disabled />
          </div>
          <div className="form-group">
            <label className="text-sm font-medium">Password</label>
            <input type="password" className="input" placeholder="••••••••" disabled />
          </div>
          <button className="btn btn-primary w-full login-btn" disabled>
            Sign In
          </button>
        </div>

        <div className="login-divider">
          <span>OR CONTINUE WITH DEMO</span>
        </div>

        <div className="demo-actions">
          <button 
            className="btn btn-outline w-full"
            onClick={() => handleDemoLogin('ADMIN')}
          >
            Log in as Admin
          </button>
          <button 
            className="btn btn-outline w-full"
            onClick={() => handleDemoLogin('TEAM')}
          >
            Log in as Team User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
