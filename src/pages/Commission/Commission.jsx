import React from 'react';
import { mockCommissionData } from '../../data/mockData';
import { DollarSign, CheckCircle, Clock } from 'lucide-react';

const Commission = () => {
  const totalCommission = mockCommissionData.reduce((acc, curr) => acc + curr.amount, 0);
  const pendingCommission = mockCommissionData.filter(c => c.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Commission Management</h1>
          <p className="text-gray-500 mt-1">Review and process freelancer payouts.</p>
        </div>
        <button className="btn btn-primary">Process Payouts</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-teal bg-opacity-10 text-teal rounded-lg">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Commission</p>
              <h3 className="text-2xl font-bold">${totalCommission.toLocaleString()}</h3>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-warning bg-opacity-10 text-warning rounded-lg">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Pending Payouts</p>
              <h3 className="text-2xl font-bold">${pendingCommission.toLocaleString()}</h3>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-success bg-opacity-10 text-success rounded-lg">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Average Rate</p>
              <h3 className="text-2xl font-bold">10%</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header border-b flex justify-between items-center">
          <h3 className="font-semibold text-lg">Commission Breakdown</h3>
          <div className="flex gap-2">
            <select className="input !py-1 !px-2 text-sm w-auto">
              <option>All Statuses</option>
              <option>Pending</option>
              <option>Paid</option>
            </select>
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Freelancer</th>
                <th>Deal Value</th>
                <th>Commission %</th>
                <th>Commission Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mockCommissionData.map(c => (
                <tr key={c.id}>
                  <td className="font-medium">{c.freelancer}</td>
                  <td>${c.dealValue.toLocaleString()}</td>
                  <td>{c.rate}%</td>
                  <td className="font-medium text-teal">${c.amount.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${c.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    {c.status === 'Pending' ? (
                      <button className="text-sm text-teal font-medium hover:underline">Pay Now</button>
                    ) : (
                      <span className="text-sm text-gray-400">Paid</span>
                    )}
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

export default Commission;
