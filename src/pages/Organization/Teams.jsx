import React from 'react';
import { mockTeams } from '../../data/mockData';
import { Users, Target, DollarSign, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Teams = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Teams Overview</h1>
          <p className="text-gray-500 mt-1">Manage and monitor all teams across the organization.</p>
        </div>
        <button className="btn btn-primary">Create New Team</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTeams.map((team) => (
          <div key={team.id} className="card hover:border-teal hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/members')}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg">{team.name}</h3>
                <p className="text-sm text-gray-500">Lead: {team.leader}</p>
              </div>
              <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                <Users size={20} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 my-6">
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 flex items-center gap-1"><Target size={14}/> Leads</p>
                <p className="font-bold text-charcoal">{team.leads}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1 flex items-center gap-1"><DollarSign size={14}/> Revenue</p>
                <p className="font-bold text-teal">${team.revenue.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Conversion</p>
                <p className="font-bold text-charcoal">{team.conversionRate}%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Members</p>
                <p className="font-bold text-charcoal">{team.membersCount}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm font-medium text-teal hover:text-teal-light">
              View Team Details <ArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teams;
