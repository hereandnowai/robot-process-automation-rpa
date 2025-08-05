
import React, { useState, useCallback } from 'react';
import { Bot, LogEntry, Workflow, Action, ActionType } from './types';
import { INITIAL_BOTS, INITIAL_LOGS, INITIAL_WORKFLOW, ACTION_DEFINITIONS } from './constants';
import Header from './components/Header';
import WorkflowActionsPanel from './components/WorkflowActionsPanel';
import WorkflowCanvas from './components/WorkflowCanvas';
import BotDashboard from './components/BotDashboard';
import LogViewer from './components/LogViewer';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import NaturalLanguageInput from './components/NaturalLanguageInput';
import Footer from './components/Footer';
import useRpaSimulator from './hooks/useRpaSimulator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'designer' | 'analytics'>('designer');
  const [workflow, setWorkflow] = useState<Workflow>(INITIAL_WORKFLOW);
  const [bots, setBots] = useState<Bot[]>(INITIAL_BOTS);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);

  const addLog = useCallback((entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogs(prev => [{ ...entry, id: prev.length + 1, timestamp: new Date() }, ...prev]);
  }, []);

  const { isRunning, runWorkflow, stopWorkflow } = useRpaSimulator({
    workflow,
    setBots,
    addLog,
  });

  const addAction = (type: ActionType) => {
    const newAction: Action = {
      id: Date.now(),
      type: type,
      name: ACTION_DEFINITIONS[type].name,
      params: { ...ACTION_DEFINITIONS[type].defaultParams },
    };
    setWorkflow(prev => ({ ...prev, actions: [...prev.actions, newAction] }));
    addLog({ botId: 'System', message: `Action "${newAction.name}" added to workflow.`, status: 'info' });
  };

  const updateAction = (updatedAction: Action) => {
    setWorkflow(prev => ({
      ...prev,
      actions: prev.actions.map(a => a.id === updatedAction.id ? updatedAction : a),
    }));
  };
  
  const removeAction = (actionId: number) => {
    const actionToRemove = workflow.actions.find(a => a.id === actionId);
    setWorkflow(prev => ({
      ...prev,
      actions: prev.actions.filter(a => a.id !== actionId),
    }));
    if (actionToRemove) {
       addLog({ botId: 'System', message: `Action "${actionToRemove.name}" removed.`, status: 'info' });
    }
  };

  const clearWorkflow = () => {
    setWorkflow(prev => ({ ...prev, actions: [] }));
    addLog({ botId: 'System', message: 'Workflow cleared.', status: 'info' });
  };

  const handleRun = () => {
    addLog({ botId: 'System', message: `Starting workflow "${workflow.name}"...`, status: 'info' });
    runWorkflow();
  };
  
  const handleStop = () => {
    addLog({ botId: 'System', message: `Stopping workflow "${workflow.name}"...`, status: 'warning' });
    stopWorkflow();
  };
  
  const handleGeneratedWorkflow = (generatedWorkflow: Partial<Workflow>) => {
    const fullWorkflow: Workflow = {
      id: workflow.id,
      name: generatedWorkflow.name || "Generated Workflow",
      description: generatedWorkflow.description || "Workflow generated from natural language.",
      actions: (generatedWorkflow.actions || []).map((a, index) => ({
        ...a,
        id: Date.now() + index,
        name: ACTION_DEFINITIONS[a.type]?.name || a.type,
      })),
      schedule: null,
    };
    setWorkflow(fullWorkflow);
    addLog({ botId: 'System', message: `New workflow generated from your request.`, status: 'success' });
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header />
      <main className="flex-grow p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg">
            <button onClick={() => setActiveTab('designer')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'designer' ? 'bg-brand-primary text-gray-900 font-semibold' : 'text-gray-300 hover:bg-gray-700'}`}>
              Workflow Designer
            </button>
            <button onClick={() => setActiveTab('analytics')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'analytics' ? 'bg-brand-primary text-gray-900 font-semibold' : 'text-gray-300 hover:bg-gray-700'}`}>
              Analytics
            </button>
          </div>
          {activeTab === 'designer' && (
            <div className="flex items-center space-x-3">
              <button onClick={clearWorkflow} disabled={isRunning} className="px-4 py-2 text-sm font-medium bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors">Clear</button>
              <button onClick={handleStop} disabled={!isRunning} className="px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors">Stop</button>
              <button onClick={handleRun} disabled={isRunning} className="px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors">Run Workflow</button>
            </div>
          )}
        </div>

        {activeTab === 'designer' ? (
          <>
            <NaturalLanguageInput onWorkflowGenerated={handleGeneratedWorkflow} disabled={isRunning} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-3">
                <WorkflowActionsPanel onAddAction={addAction} disabled={isRunning} />
              </div>
              <div className="lg:col-span-6">
                <WorkflowCanvas workflow={workflow} onUpdateAction={updateAction} onRemoveAction={removeAction} isRunning={isRunning} />
              </div>
              <div className="lg:col-span-3 space-y-6">
                <BotDashboard bots={bots} />
                <LogViewer logs={logs} />
              </div>
            </div>
          </>
        ) : (
          <AnalyticsDashboard />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
