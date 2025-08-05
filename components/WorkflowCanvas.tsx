
import React from 'react';
import { Workflow, Action } from '../types';
import ActionBlock from './ActionBlock';
import Icon from './Icon';

interface WorkflowCanvasProps {
  workflow: Workflow;
  onUpdateAction: (action: Action) => void;
  onRemoveAction: (actionId: number) => void;
  isRunning: boolean;
}

const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({ workflow, onUpdateAction, onRemoveAction, isRunning }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 h-full">
      <h3 className="text-lg font-semibold mb-4 text-white">{workflow.name}</h3>
      <div className="space-y-3">
        {workflow.actions.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed border-gray-600 rounded-lg">
            <Icon name="plus" className="mx-auto h-12 w-12 text-gray-500" />
            <h3 className="mt-2 text-sm font-medium text-gray-300">Empty Workflow</h3>
            <p className="mt-1 text-sm text-gray-500">Add actions from the left panel to get started.</p>
          </div>
        ) : (
          workflow.actions.map((action, index) => (
            <ActionBlock
              key={action.id}
              action={action}
              index={index}
              onUpdate={onUpdateAction}
              onRemove={onRemoveAction}
              disabled={isRunning}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default WorkflowCanvas;
