import React from 'react';
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  Briefcase, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Sparkles,
  LogOut,
  Bell,
  Search
} from 'lucide-react';
import './AppLayout.css';

const AppLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const isAdmin = user.role === 'ADMIN';

  const navItems = [
    { label: 'Overview', path: '/', icon: <LayoutDashboard size={20} />, roles: ['ADMIN'] },
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} />, roles: ['TEAM'] },
    { label: 'Teams', path: '/teams', icon: <Users size={20} />, roles: ['ADMIN'] },
    { label: 'Members', path: '/members', icon: <Users size={20} />, roles: ['TEAM'] },
    { label: 'Leads', path: '/leads', icon: <Target size={20} />, roles: ['ADMIN', 'TEAM'] },
    { label: 'Contributions', path: '/contributions', icon: <Briefcase size={20} />, roles: ['ADMIN', 'TEAM'] },
    { label: 'Commission', path: '/commission', icon: <DollarSign size={20} />, roles: ['ADMIN', 'TEAM'] },
    { label: 'Revenue', path: '/revenue', icon: <TrendingUp size={20} />, roles: ['ADMIN', 'TEAM'] },
    { label: 'Reports', path: '/reports', icon: <FileText size={20} />, roles: ['ADMIN', 'TEAM'] },
    { label: 'AI Insights', path: '/ai', icon: <Sparkles size={20} />, roles: ['ADMIN'] },
  ];

  const visibleNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">Z</div>
          <span className="brand-name">Zentrix</span>
        </div>
        
        <nav className="sidebar-nav">
          {visibleNavItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search..." className="search-input" />
          </div>

          <div className="topbar-actions">
            <button className="icon-btn">
              <Bell size={20} />
            </button>
            <div className="user-profile">
              <div className="role-badge">{user.role}</div>
              <img src={user.avatar} alt="User" className="avatar" />
              <button onClick={logout} className="icon-btn logout-btn">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
