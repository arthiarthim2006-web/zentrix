import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Target, Briefcase, CheckCircle } from 'lucide-react';
import { mockTeams, mockMembers, mockLeads } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';
import './Dashboard.css';

const StatCard = ({ title, value, icon, trend, positive }) => (
  <div className="card stat-card">
    <div className="stat-header">
      <div>
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className="stat-icon">{icon}</div>
    </div>
    <div className="stat-footer">
      <span className={`badge ${positive ? 'badge-success' : 'badge-danger'}`}>
        {trend}
      </span>
      <span className="text-xs text-gray-400 ml-2">vs last month</span>
    </div>
  </div>
);

const TeamDashboard = () => {
  const { user } = useAuth();
  const team = mockTeams.find(t => t.id === user.teamId) || mockTeams[0];
  const teamMembers = mockMembers.filter(m => m.teamId === team.id);
  const teamLeads = mockLeads.filter(l => teamMembers.some(m => m.name === l.assignee));

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {team.name}</h1>
          <p className="text-gray-500 mt-1">Here is the latest update on your team's performance.</p>
        </div>
        <button className="btn btn-primary">Add New Lead</button>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Team Revenue" 
          value={`$${team.revenue.toLocaleString()}`} 
          icon={<DollarSign size={24} />} 
          trend={team.trend} 
          positive={team.trend.includes('+')} 
        />
        <StatCard 
          title="Active Leads" 
          value={team.leads} 
          icon={<Target size={24} />} 
          trend="+2" 
          positive={true} 
        />
        <StatCard 
          title="Team Members" 
          value={teamMembers.length} 
          icon={<Briefcase size={24} />} 
          trend="0" 
          positive={true} 
        />
        <StatCard 
          title="Conversion Rate" 
          value={`${team.conversionRate}%`} 
          icon={<CheckCircle size={24} />} 
          trend="+5%" 
          positive={true} 
        />
      </div>

      <div className="charts-grid-single">
        <div className="card chart-card">
          <div className="card-header">
            <h3 className="font-semibold text-lg">Member Performance (Revenue)</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={teamMembers}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <Tooltip cursor={{fill: 'rgba(31, 111, 114, 0.05)'}} />
                <Bar dataKey="revenue" fill="#D9A62E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="card-header border-b">
          <h3 className="font-semibold text-lg">Recent Leads</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Value</th>
                <th>Assignee</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {teamLeads.slice(0, 5).map(lead => (
                <tr key={lead.id}>
                  <td>
                    <div className="font-medium text-charcoal">{lead.client}</div>
                    <div className="text-xs text-gray-500">{lead.source}</div>
                  </td>
                  <td className="font-medium">${lead.value.toLocaleString()}</td>
                  <td>{lead.assignee}</td>
                  <td>
                    <span className={`badge ${lead.status === 'Won' ? 'badge-success' : 'badge-info'}`}>
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
              {teamLeads.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">No recent leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeamDashboard;
