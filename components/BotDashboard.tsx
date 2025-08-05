
import React from 'react';
import { Bot, BotStatus } from '../types';
import Icon from './Icon';

interface BotDashboardProps {
  bots: Bot[];
}

const BotDashboard: React.FC<BotDashboardProps> = ({ bots }) => {
  const getStatusClasses = (status: BotStatus) => {
    switch (status) {
      case 'running': return 'bg-yellow-500 text-yellow-900';
      case 'completed': return 'bg-green-500 text-green-900';
      case 'failed': return 'bg-red-500 text-red-900';
      case 'stopped': return 'bg-gray-500 text-white';
      case 'idle':
      default:
        return 'bg-blue-500 text-blue-900';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-4 text-white">Bot Status</h3>
      <div className="space-y-3">
        {bots.map(bot => (
          <div key={bot.id} className="bg-gray-700 p-3 rounded-md flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon name="bot" className="w-6 h-6 text-gray-400" />
              <div>
                <p className="font-semibold text-sm text-white">{bot.name}</p>
                <p className="text-xs text-gray-400">{bot.currentTask}</p>
              </div>
            </div>
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${getStatusClasses(bot.status)}`}>
              {bot.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BotDashboard;
