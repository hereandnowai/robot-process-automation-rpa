
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ANALYTICS_DATA } from '../constants';

const AnalyticsDashboard: React.FC = () => {
  const StatCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h4 className="text-sm font-medium text-gray-400">{title}</h4>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{description}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Success Rate" value={`${ANALYTICS_DATA.successRate}%`} description="Of all tasks executed" />
        <StatCard title="Tasks Completed" value={ANALYTICS_DATA.tasksCompleted.toLocaleString()} description="In the last 30 days" />
        <StatCard title="Time Saved (Hours)" value={ANALYTICS_DATA.timeSaved} description="Estimated manual effort saved" />
        <StatCard title="Errors Encountered" value={ANALYTICS_DATA.errors} description="Require investigation" />
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Bot Activity This Week</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ANALYTICS_DATA.botActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#f3f4f6' }}
            />
            <Legend wrapperStyle={{ color: '#d1d5db' }}/>
            <Bar dataKey="completed" stackId="a" fill="#22c55e" name="Completed" />
            <Bar dataKey="running" stackId="a" fill="#facc15" name="Running" />
            <Bar dataKey="failed" stackId="a" fill="#ef4444" name="Failed" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
