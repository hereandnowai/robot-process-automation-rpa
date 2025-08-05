
import React, { useState } from 'react';
import { Action, ActionParams } from '../types';
import { ACTION_DEFINITIONS } from '../constants';
import Icon from './Icon';

interface ActionBlockProps {
  action: Action;
  index: number;
  onUpdate: (action: Action) => void;
  onRemove: (actionId: number) => void;
  disabled: boolean;
}

const ActionBlock: React.FC<ActionBlockProps> = ({ action, index, onUpdate, onRemove, disabled }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const definition = ACTION_DEFINITIONS[action.type];

  const handleParamChange = (param: keyof ActionParams, value: string | number) => {
    onUpdate({
      ...action,
      params: {
        ...action.params,
        [param]: value,
      },
    });
  };

  const getStatusColor = () => {
    switch (action.status) {
      case 'running': return 'border-l-yellow-400';
      case 'completed': return 'border-l-green-500';
      case 'failed': return 'border-l-red-500';
      default: return 'border-l-gray-600';
    }
  };
  
  const renderParamInput = (param: keyof ActionParams, value: any) => {
    const key = `${action.id}-${param}`;
    if (typeof value === 'number') {
      return <input type="number" id={key} value={value} onChange={(e) => handleParamChange(param, parseInt(e.target.value, 10))} className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1 text-sm text-gray-200 focus:ring-brand-primary focus:border-brand-primary" disabled={disabled} />;
    }
    return <input type="text" id={key} value={value} onChange={(e) => handleParamChange(param, e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1 text-sm text-gray-200 focus:ring-brand-primary focus:border-brand-primary" disabled={disabled} />;
  }

  return (
    <div className={`bg-gray-700 rounded-lg shadow-md transition-all duration-300 border-l-4 ${getStatusColor()}`}>
      <div className="flex items-center p-3 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <span className="text-gray-400 font-mono text-sm mr-3">{index + 1}</span>
        <div className="text-brand-secondary mr-3">{definition.icon}</div>
        <div className="flex-grow">
          <p className="font-semibold text-white">{definition.name}</p>
          <p className="text-xs text-gray-400 truncate max-w-xs">{Object.values(action.params).join(', ')}</p>
        </div>
        <div className="flex items-center space-x-2">
            <button onClick={(e) => { e.stopPropagation(); onRemove(action.id); }} className="p-1 text-gray-400 hover:text-red-500" disabled={disabled}>
              <Icon name="trash" className="w-4 h-4" />
            </button>
            <Icon name={isExpanded ? 'chevron-up' : 'chevron-down'} className="w-5 h-5 text-gray-400" />
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 border-t border-gray-600 bg-gray-700/50">
          <h4 className="font-semibold text-sm mb-2 text-gray-300">Parameters</h4>
          <div className="space-y-2">
            {Object.entries(action.params).map(([param, value]) => (
               <div key={param} className="grid grid-cols-3 items-center gap-2">
                 <label htmlFor={`${action.id}-${param}`} className="text-xs font-medium text-gray-400 capitalize">{param.replace(/([A-Z])/g, ' $1')}:</label>
                 <div className="col-span-2">
                   {renderParamInput(param as keyof ActionParams, value)}
                 </div>
               </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionBlock;
