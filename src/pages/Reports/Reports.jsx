import React, { useState } from 'react';
import { mockReports } from '../../data/mockData';
import { FileText, Download, Eye, AlertCircle } from 'lucide-react';

const Reports = () => {
  const [toastMessage, setToastMessage] = useState('');

  const handleExport = (reportName) => {
    setToastMessage(`Report "${reportName}" prepared successfully.`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <div className="flex flex-col gap-6 relative">
      {toastMessage && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-teal text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-fade-in-down">
          <CheckCircleIcon /> {toastMessage}
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-gray-500 mt-1">Generate, view, and export organization reports.</p>
        </div>
        <button className="btn btn-primary">Generate New Report</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockReports.map(report => (
          <div key={report.id} className="card hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gray-100 text-teal rounded-lg">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{report.title}</h3>
                  <p className="text-sm text-gray-500">{report.date}</p>
                </div>
              </div>
              <span className={`badge ${report.status === 'Ready' ? 'badge-success' : 'badge-warning'}`}>
                {report.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-6">{report.description}</p>
            <div className="flex gap-3">
              <button className="btn btn-outline flex-1">
                <Eye size={16} /> View
              </button>
              <button 
                className="btn btn-primary flex-1"
                onClick={() => handleExport(report.title)}
                disabled={report.status !== 'Ready'}
              >
                <Download size={16} /> Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Reports;
