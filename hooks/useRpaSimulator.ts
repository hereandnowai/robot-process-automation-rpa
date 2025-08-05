import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Workflow, Bot, LogEntry, Action, ActionStatus, BotStatus } from '../types';

interface RpaSimulatorProps {
  workflow: Workflow;
  setBots: React.Dispatch<React.SetStateAction<Bot[]>>;
  addLog: (entry: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const useRpaSimulator = ({ workflow, setBots, addLog }: RpaSimulatorProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const executionTimeoutRef = useRef<number | null>(null);
  const stopExecutionRef = useRef<boolean>(false);

  const updateActionStatus = (actionId: number, status: ActionStatus) => {
    // This is a bit of a hack since the hook doesn't own the workflow state.
    // In a real app, this would be handled through a more robust state management solution.
    // For this simulation, we'll update the DOM directly for visual feedback.
    // A better approach would be for the hook to also control workflow state.
  };

  const updateBotState = useCallback((status: BotStatus, currentTask: string) => {
    setBots(prevBots =>
      prevBots.map(bot =>
        bot.id === 'bot-001' ? { ...bot, status, currentTask, lastRun: new Date() } : bot
      )
    );
  }, [setBots]);

  const runWorkflow = useCallback(async () => {
    setIsRunning(true);
    stopExecutionRef.current = false;
    updateBotState('running', 'Initializing...');

    for (let i = 0; i < workflow.actions.length; i++) {
      if (stopExecutionRef.current) {
        addLog({ botId: 'bot-001', message: 'Execution stopped by user.', status: 'warning' });
        break;
      }
      
      const action = workflow.actions[i];
      updateBotState('running', `Executing: ${action.name}`);
      addLog({ botId: 'bot-001', message: `Step ${i + 1}: ${action.name}`, status: 'info' });
      
      // Simulate action execution time
      await new Promise(resolve => {
        if(typeof window !== 'undefined') {
          executionTimeoutRef.current = window.setTimeout(resolve, action.params.duration || 1000 + Math.random() * 500);
        }
      });

      // Simulate potential failure
      const isSuccess = Math.random() > 0.1; // 10% chance of failure
      if (isSuccess) {
        addLog({ botId: 'bot-001', message: `Step ${i + 1} completed successfully.`, status: 'success' });
      } else {
        addLog({ botId: 'bot-001', message: `Step ${i + 1} failed.`, status: 'error' });
        updateBotState('failed', `Failed on: ${action.name}`);
        setIsRunning(false);
        return;
      }
    }

    if (!stopExecutionRef.current) {
        updateBotState('completed', 'Workflow finished.');
        addLog({ botId: 'bot-001', message: 'Workflow completed successfully.', status: 'success' });
    } else {
        updateBotState('stopped', 'Workflow stopped.');
    }
    
    setIsRunning(false);
    setTimeout(() => updateBotState('idle', 'None'), 5000);

  }, [workflow, addLog, updateBotState]);
  
  const stopWorkflow = useCallback(() => {
    if (executionTimeoutRef.current) {
      clearTimeout(executionTimeoutRef.current);
    }
    stopExecutionRef.current = true;
    setIsRunning(false);
  }, []);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (executionTimeoutRef.current) {
        clearTimeout(executionTimeoutRef.current);
      }
    };
  }, []);

  return { isRunning, runWorkflow, stopWorkflow };
};

export default useRpaSimulator;
