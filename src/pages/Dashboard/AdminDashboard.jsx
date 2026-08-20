import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, Users, Target, Activity, TrendingUp } from 'lucide-react';
import { mockTeams, mockRevenueData } from '../../data/mockData';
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

const AdminDashboard = () => {
  const totalRevenue = mockTeams.reduce((acc, team) => acc + team.revenue, 0);
  const totalLeads = mockTeams.reduce((acc, team) => acc + team.leads, 0);

  const pieData = mockTeams.map(t => ({ name: t.name, value: t.revenue }));
  const COLORS = ['#1F6F72', '#D9A62E', '#C9A96E'];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="text-2xl font-bold">Organization Overview</h1>
          <p className="text-gray-500 mt-1">Here's what's happening across your organization today.</p>
        </div>
        <button className="btn btn-primary">Download Report</button>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Total Revenue" 
          value={`$${totalRevenue.toLocaleString()}`} 
          icon={<DollarSign size={24} />} 
          trend="+14.5%" 
          positive={true} 
        />
        <StatCard 
          title="Active Teams" 
          value={mockTeams.length} 
          icon={<Users size={24} />} 
          trend="+1" 
          positive={true} 
        />
        <StatCard 
          title="Active Leads" 
          value={totalLeads} 
          icon={<Target size={24} />} 
          trend="+5.2%" 
          positive={true} 
        />
        <StatCard 
          title="Avg Conversion" 
          value="65%" 
          icon={<Activity size={24} />} 
          trend="-2.1%" 
          positive={false} 
        />
      </div>

      <div className="charts-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3 className="font-semibold text-lg">Revenue Overview</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockRevenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6F72" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#1F6F72" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#1F6F72" fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h3 className="font-semibold text-lg">Revenue by Team</h3>
          </div>
          <div className="chart-container flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="card-header border-b">
          <h3 className="font-semibold text-lg">Team Performance</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Team</th>
                <th>Leader</th>
                <th>Members</th>
                <th>Revenue</th>
                <th>Leads</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {mockTeams.map(team => (
                <tr key={team.id}>
                  <td>
                    <div className="font-medium text-charcoal">{team.name}</div>
                  </td>
                  <td>{team.leader}</td>
                  <td>{team.membersCount}</td>
                  <td className="font-medium">${team.revenue.toLocaleString()}</td>
                  <td>{team.leads}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-teal h-2 rounded-full" 
                          style={{ width: `${team.performanceScore}%`, backgroundColor: 'var(--color-teal)' }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">{team.performanceScore}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
