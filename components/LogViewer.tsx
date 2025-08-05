
import React from 'react';
import { LogEntry, LogStatus } from '../types';
import Icon from './Icon';

interface LogViewerProps {
  logs: LogEntry[];
}

const LogViewer: React.FC<LogViewerProps> = ({ logs }) => {
  const getLogIcon = (status: LogStatus) => {
    switch (status) {
      case 'success': return <Icon name="success" className="w-4 h-4 text-green-400" />;
      case 'warning': return <Icon name="warning" className="w-4 h-4 text-yellow-400" />;
      case 'error': return <Icon name="error" className="w-4 h-4 text-red-400" />;
      case 'info':
      default:
        return <Icon name="info" className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-4 text-white">Execution Logs</h3>
      <div className="bg-gray-900 rounded-md p-2 h-64 overflow-y-auto flex flex-col-reverse">
        <div className="space-y-2">
          {logs.map(log => (
            <div key={log.id} className="flex items-start space-x-2 text-xs">
              <div className="flex-shrink-0 mt-0.5">{getLogIcon(log.status)}</div>
              <div className="flex-grow">
                <p className="text-gray-300">
                  <span className="font-mono text-gray-500 mr-2">{log.timestamp.toLocaleTimeString()}</span>
                  <span className="font-semibold text-gray-400 mr-1">[{log.botId}]</span>
                  {log.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogViewer;
