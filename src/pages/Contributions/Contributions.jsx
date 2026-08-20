import React from 'react';
import { mockContributions } from '../../data/mockData';
import { Award, Target, Clock, DollarSign } from 'lucide-react';

const Contributions = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Contributions</h1>
          <p className="text-gray-500 mt-1">Track individual freelancer contributions and metrics.</p>
        </div>
        <button className="btn btn-outline">Export Data</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center p-6">
          <div className="inline-flex p-3 rounded-full bg-teal bg-opacity-10 text-teal mb-4">
            <Award size={24} />
          </div>
          <h3 className="text-3xl font-bold text-charcoal">145</h3>
          <p className="text-gray-500 text-sm mt-1">Total Contributions</p>
        </div>
        <div className="card text-center p-6">
          <div className="inline-flex p-3 rounded-full bg-mustard bg-opacity-10 text-mustard mb-4">
            <Target size={24} />
          </div>
          <h3 className="text-3xl font-bold text-charcoal">1,240</h3>
          <p className="text-gray-500 text-sm mt-1">Tasks Completed</p>
        </div>
        <div className="card text-center p-6">
          <div className="inline-flex p-3 rounded-full bg-info bg-opacity-10 text-info mb-4">
            <Clock size={24} />
          </div>
          <h3 className="text-3xl font-bold text-charcoal">3,450</h3>
          <p className="text-gray-500 text-sm mt-1">Hours Logged</p>
        </div>
        <div className="card text-center p-6">
          <div className="inline-flex p-3 rounded-full bg-success bg-opacity-10 text-success mb-4">
            <DollarSign size={24} />
          </div>
          <h3 className="text-3xl font-bold text-charcoal">$295k</h3>
          <p className="text-gray-500 text-sm mt-1">Revenue Generated</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header border-b">
          <h3 className="font-semibold text-lg">Top Contributors</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Freelancer</th>
                <th>Tasks Completed</th>
                <th>Hours Logged</th>
                <th>Revenue Generated</th>
                <th>Impact Score</th>
              </tr>
            </thead>
            <tbody>
              {mockContributions.map(c => (
                <tr key={c.id}>
                  <td className="font-medium">{c.freelancer}</td>
                  <td>{c.tasksCompleted}</td>
                  <td>{c.hoursLogged}h</td>
                  <td className="font-medium text-teal">${c.revenueGen.toLocaleString()}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                        <div className="bg-mustard h-2 rounded-full" style={{ width: `${(c.revenueGen / 150000) * 100}%` }}></div>
                      </div>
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

export default Contributions;
