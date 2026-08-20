import React, { useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockRevenueData, mockTeams } from '../../data/mockData';
import { TrendingUp, Calendar } from 'lucide-react';

const RevenueAnalytics = () => {
  const [dateRange, setDateRange] = useState('6 Months');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Revenue Analytics</h1>
          <p className="text-gray-500 mt-1">Detailed breakdown of organizational income.</p>
        </div>
        <div className="flex gap-2 bg-white rounded-lg p-1 border border-gray-200">
          {['7 Days', '30 Days', '3 Months', '6 Months', '1 Year'].map(range => (
            <button 
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${dateRange === range ? 'bg-teal text-white' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card md:col-span-1">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Total Revenue</h3>
          <p className="text-3xl font-bold text-charcoal mb-4">$422,000</p>
          <div className="flex items-center text-success text-sm font-medium">
            <TrendingUp size={16} className="mr-1" />
            +14.5% vs last period
          </div>
          <hr className="my-4 border-gray-200" />
          <h3 className="text-sm font-medium text-gray-500 mb-1">Average Deal Size</h3>
          <p className="text-xl font-bold text-charcoal">$45,000</p>
        </div>

        <div className="card md:col-span-3">
          <div className="card-header mb-4">
            <h3 className="font-semibold text-lg">Revenue Trend ({dateRange})</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockRevenueData}>
                <defs>
                  <linearGradient id="colorRev2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D9A62E" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#D9A62E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#D9A62E" fillOpacity={1} fill="url(#colorRev2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header border-b">
          <h3 className="font-semibold text-lg">Revenue by Team</h3>
        </div>
        <div className="h-80 pt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockTeams} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} width={150} />
              <Tooltip cursor={{fill: 'rgba(31, 111, 114, 0.05)'}} />
              <Bar dataKey="revenue" fill="#1F6F72" radius={[0, 4, 4, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;
