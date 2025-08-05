
import React from 'react';
import { ActionType } from '../types';
import { ACTION_DEFINITIONS } from '../constants';
import Icon from './Icon';

interface WorkflowActionsPanelProps {
  onAddAction: (type: ActionType) => void;
  disabled: boolean;
}

const WorkflowActionsPanel: React.FC<WorkflowActionsPanelProps> = ({ onAddAction, disabled }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 h-full">
      <h3 className="text-lg font-semibold mb-4 text-white">Actions Library</h3>
      <div className="space-y-2">
        {Object.entries(ACTION_DEFINITIONS).map(([type, def]) => (
          <button
            key={type}
            onClick={() => onAddAction(type as ActionType)}
            disabled={disabled}
            className="w-full flex items-center space-x-3 p-3 bg-gray-700 rounded-md hover:bg-brand-primary hover:text-gray-900 transition-all duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 group"
          >
            <div className="flex-shrink-0 text-brand-secondary group-hover:text-gray-900 transition-colors">{def.icon}</div>
            <div className="text-left">
              <p className="font-semibold text-sm">{def.name}</p>
              <p className="text-xs text-gray-400 group-hover:text-gray-200">{def.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkflowActionsPanel;
