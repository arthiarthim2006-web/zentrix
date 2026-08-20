import React, { useState } from 'react';
import { mockLeads } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';
import { Plus, Search, Filter, AlignJustify, Columns, Calendar } from 'lucide-react';
import './Leads.css';

const LeadsManagement = () => {
  const { user } = useAuth();
  const [view, setView] = useState('kanban'); // 'table' or 'kanban'
  const [searchTerm, setSearchTerm] = useState('');

  const leads = mockLeads; // For simplicity, showing all leads to both roles in this demo, or we could filter by team

  const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Leads Management</h1>
          <p className="text-gray-500 mt-1">Track and manage prospective clients.</p>
        </div>
        <button className="btn btn-primary"><Plus size={18} /> New Lead</button>
      </div>

      <div className="card flex items-center justify-between !py-3">
        <div className="flex gap-4 w-full max-w-xl">
          <div className="search-container flex-1">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-outline"><Filter size={18} /> Filter</button>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            className={`p-2 rounded-md transition-colors ${view === 'kanban' ? 'bg-white shadow-sm text-teal' : 'text-gray-500'}`}
            onClick={() => setView('kanban')}
          >
            <Columns size={18} />
          </button>
          <button 
            className={`p-2 rounded-md transition-colors ${view === 'table' ? 'bg-white shadow-sm text-teal' : 'text-gray-500'}`}
            onClick={() => setView('table')}
          >
            <AlignJustify size={18} />
          </button>
        </div>
      </div>

      {view === 'kanban' ? (
        <div className="kanban-board">
          {stages.map(stage => (
            <div key={stage} className="kanban-column">
              <div className="kanban-column-header">
                <span className="font-semibold text-sm">{stage}</span>
                <span className="badge badge-neutral text-xs">
                  {leads.filter(l => l.status === stage).length}
                </span>
              </div>
              <div className="kanban-cards">
                {leads.filter(l => l.status === stage).map(lead => (
                  <div key={lead.id} className="kanban-card">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-sm">{lead.client}</h4>
                      <span className="text-xs font-medium text-teal">${(lead.value / 1000).toFixed(1)}k</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{lead.company}</p>
                    <div className="flex justify-between items-center text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {lead.lastActivity}</span>
                      <div className="bg-gray-100 px-2 py-1 rounded text-gray-600">{lead.assignee.split(' ')[0]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Value</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th>Probability</th>
                  <th>Last Activity</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id}>
                    <td>
                      <div className="font-medium">{lead.client}</div>
                      <div className="text-xs text-gray-500">{lead.company}</div>
                    </td>
                    <td className="font-medium">${lead.value.toLocaleString()}</td>
                    <td>
                      <span className="badge badge-neutral">{lead.status}</span>
                    </td>
                    <td>{lead.assignee}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-1.5 w-16">
                          <div className="bg-mustard h-1.5 rounded-full" style={{ width: `${lead.probability}%` }}></div>
                        </div>
                        <span className="text-xs">{lead.probability}%</span>
                      </div>
                    </td>
                    <td className="text-sm text-gray-500">{lead.lastActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsManagement;
