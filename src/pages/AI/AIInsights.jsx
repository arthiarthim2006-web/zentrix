import React from 'react';
import { mockAIInsights } from '../../data/mockData';
import { Sparkles, TrendingUp, AlertTriangle, Info, BellRing } from 'lucide-react';

const AIInsights = () => {
  const getIcon = (type) => {
    switch (type) {
      case 'positive': return <TrendingUp size={20} className="text-success" />;
      case 'warning': return <AlertTriangle size={20} className="text-warning" />;
      case 'info': return <Info size={20} className="text-info" />;
      case 'alert': return <BellRing size={20} className="text-danger" />;
      default: return <Sparkles size={20} className="text-teal" />;
    }
  };

  const getStyle = (type) => {
    switch (type) {
      case 'positive': return 'border-l-4 border-success bg-green-50';
      case 'warning': return 'border-l-4 border-warning bg-yellow-50';
      case 'info': return 'border-l-4 border-info bg-blue-50';
      case 'alert': return 'border-l-4 border-danger bg-red-50';
      default: return 'border-l-4 border-teal bg-teal-50';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-mustard" /> 
            AI Insights Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Smart recommendations and alerts based on your organization's data.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg text-charcoal">Actionable Recommendations</h3>
          {mockAIInsights.slice(0, 2).map((insight) => (
            <div key={insight.id} className={`card ${getStyle(insight.type)} !rounded-l-none`}>
              <div className="flex items-start gap-4">
                <div className="mt-1">{getIcon(insight.type)}</div>
                <div>
                  <p className="text-gray-800 font-medium">{insight.message}</p>
                  <div className="mt-4 flex gap-2">
                    <button className="btn btn-primary text-sm !py-1">Take Action</button>
                    <button className="btn btn-ghost text-sm !py-1">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg text-charcoal">System Observations</h3>
          {mockAIInsights.slice(2).map((insight) => (
            <div key={insight.id} className={`card ${getStyle(insight.type)} !rounded-l-none`}>
              <div className="flex items-start gap-4">
                <div className="mt-1">{getIcon(insight.type)}</div>
                <div>
                  <p className="text-gray-800 font-medium">{insight.message}</p>
                </div>
              </div>
            </div>
          ))}
          
          <div className="card bg-dark-teal text-white mt-2 border-none">
            <div className="flex items-start gap-4">
              <Sparkles className="text-mustard mt-1" />
              <div>
                <h4 className="font-bold mb-1">AI Prediction</h4>
                <p className="text-sm opacity-80">Based on current trajectory, Team A is likely to exceed their Q3 revenue targets by 15%. Consider adjusting their stretch goals.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
