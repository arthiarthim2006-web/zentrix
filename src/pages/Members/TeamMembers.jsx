import React, { useState } from 'react';
import { Search, Filter, Mail, Phone, MoreHorizontal } from 'lucide-react';
import { mockMembers, mockTeams } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';

const TeamMembers = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Admin sees all, Team sees their own team
  const members = user.role === 'ADMIN' 
    ? mockMembers 
    : mockMembers.filter(m => m.teamId === user.teamId);

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Team Members</h1>
          <p className="text-gray-500 mt-1">Manage and view freelancer performance.</p>
        </div>
        <button className="btn btn-primary">Add Member</button>
      </div>

      <div className="card">
        <div className="flex gap-4 mb-6">
          <div className="search-container flex-1 max-w-md">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search members by name or role..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-outline">
            <Filter size={18} />
            Filters
          </button>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role & Specialization</th>
                <th>Status</th>
                <th>Projects</th>
                <th>Revenue Gen</th>
                <th>Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full bg-gray-100" />
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-xs text-gray-500">
                          {user.role === 'ADMIN' ? mockTeams.find(t => t.id === member.teamId)?.name : 'Your Team'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="font-medium">{member.role}</div>
                    <div className="text-xs text-gray-500">{member.specialization}</div>
                  </td>
                  <td>
                    <span className={`badge ${member.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>{member.projects} active</td>
                  <td className="font-medium">${member.revenue.toLocaleString()}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{member.score}</span>
                      <span className="text-gray-400 text-xs">/100</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-2 text-gray-400">
                      <button className="p-1 hover:text-teal transition-colors"><Mail size={16} /></button>
                      <button className="p-1 hover:text-teal transition-colors"><Phone size={16} /></button>
                      <button className="p-1 hover:text-teal transition-colors"><MoreHorizontal size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-gray-500">
                    No members found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;
