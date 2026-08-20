import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

import Login from './pages/Login/Login';
import AppLayout from './components/layout/AppLayout';

import AdminDashboard from './pages/Dashboard/AdminDashboard';
import TeamDashboard from './pages/Dashboard/TeamDashboard';
import Teams from './pages/Organization/Teams';
import TeamMembers from './pages/Members/TeamMembers';
import LeadsManagement from './pages/Leads/LeadsManagement';
import Contributions from './pages/Contributions/Contributions';
import Commission from './pages/Commission/Commission';
import RevenueAnalytics from './pages/Revenue/RevenueAnalytics';
import Reports from './pages/Reports/Reports';
import AIInsights from './pages/AI/AIInsights';

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/" element={<AppLayout />}>
        {/* Dynamic Home Route based on Role */}
        <Route index element={user?.role === 'ADMIN' ? <AdminDashboard /> : <TeamDashboard />} />
        
        {/* Admin Routes */}
        <Route path="teams" element={<Teams />} />
        <Route path="ai" element={<AIInsights />} />

        {/* Team Routes */}
        <Route path="members" element={<TeamMembers />} />

        {/* Shared Routes */}
        <Route path="leads" element={<LeadsManagement />} />
        <Route path="contributions" element={<Contributions />} />
        <Route path="commission" element={<Commission />} />
        <Route path="revenue" element={<RevenueAnalytics />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
