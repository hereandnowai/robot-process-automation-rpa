
import { Bot, LogEntry, Workflow, ActionType, Action } from './types';
import Icon from './components/Icon';
import React from 'react';

export const INITIAL_BOTS: Bot[] = [
  { id: 'bot-001', name: 'Invoice Processor', status: 'idle', currentTask: 'None', lastRun: new Date('2023-10-26T10:00:00Z') },
  { id: 'bot-002', name: 'Data Entry Bot', status: 'idle', currentTask: 'None', lastRun: new Date('2023-10-25T14:30:00Z') },
  { id: 'bot-003', name: 'Report Generator', status: 'idle', currentTask: 'None', lastRun: new Date('2023-10-26T08:00:00Z') },
];

export const INITIAL_LOGS: LogEntry[] = [
  { id: 1, botId: 'System', message: 'RPA system initialized.', timestamp: new Date(), status: 'info' },
];

export const INITIAL_WORKFLOW: Workflow = {
  id: 'wf-01',
  name: 'Sample Web Automation',
  description: 'A sample workflow to demonstrate web automation capabilities.',
  actions: [
    { id: 1, type: ActionType.CLICK, name: 'Click Login Button', params: { selector: '#login-btn' }, status: 'idle' },
    { id: 2, type: ActionType.TYPE, name: 'Type Username', params: { selector: '#username', text: 'admin' }, status: 'idle' },
    { id: 3, type: ActionType.TYPE, name: 'Type Password', params: { selector: '#password', text: '********' }, status: 'idle' },
    { id: 4, type: ActionType.CLICK, name: 'Click Submit', params: { selector: '#submit-btn' }, status: 'idle' },
    { id: 5, type: ActionType.WAIT, name: 'Wait for Page Load', params: { duration: 3000 }, status: 'idle' },
  ],
  schedule: '0 8 * * *',
};

type ActionDefinition = {
  name: string;
  description: string;
  icon: React.ReactNode;
  defaultParams: Action['params'];
};

export const ACTION_DEFINITIONS: Record<ActionType, ActionDefinition> = {
  [ActionType.CLICK]: { name: 'Click Element', description: 'Clicks a UI element.', icon: React.createElement(Icon, { name: 'hand-click' }), defaultParams: { selector: '.btn' } },
  [ActionType.TYPE]: { name: 'Type Text', description: 'Types text into a field.', icon: React.createElement(Icon, { name: 'keyboard' }), defaultParams: { selector: 'input[type="text"]', text: 'Hello, World!' } },
  [ActionType.READ_FILE]: { name: 'Read File', description: 'Reads content from a file.', icon: React.createElement(Icon, { name: 'file-text' }), defaultParams: { filePath: 'C:\\data\\input.txt' } },
  [ActionType.WAIT]: { name: 'Wait', description: 'Pauses execution for a set time.', icon: React.createElement(Icon, { name: 'clock' }), defaultParams: { duration: 1000 } },
  [ActionType.LOOP_START]: { name: 'Loop Start', description: 'Starts a repeating block.', icon: React.createElement(Icon, { name: 'repeat' }), defaultParams: { iterations: 3 } },
  [ActionType.LOOP_END]: { name: 'Loop End', description: 'Ends a repeating block.', icon: React.createElement(Icon, { name: 'repeat' }), defaultParams: {} },
  [ActionType.CONDITION_IF]: { name: 'If Condition', description: 'Executes block if condition is true.', icon: React.createElement(Icon, { name: 'branch' }), defaultParams: { condition: 'variable > 10' } },
  [ActionType.CONDITION_ELSE]: { name: 'Else Condition', description: 'Executes if condition is false.', icon: React.createElement(Icon, { name: 'branch' }), defaultParams: {} },
  [ActionType.CONDITION_END]: { name: 'End If', description: 'Ends a conditional block.', icon: React.createElement(Icon, { name: 'branch' }), defaultParams: {} },
  [ActionType.API_CALL]: { name: 'API Call', description: 'Makes an HTTP request.', icon: React.createElement(Icon, { name: 'cloud' }), defaultParams: { apiUrl: 'https://api.example.com/data' } },
  [ActionType.EXTRACT_TEXT]: { name: 'Extract Text', description: 'Extracts text from an element.', icon: React.createElement(Icon, { name: 'capture' }), defaultParams: { selector: '.data-point', variableName: 'extractedData' } },
};

export const ANALYTICS_DATA = {
  successRate: 92.5,
  tasksCompleted: 1489,
  timeSaved: 212, // in hours
  errors: 123,
  botActivity: [
    { date: 'Mon', running: 30, completed: 240, failed: 4 },
    { date: 'Tue', running: 45, completed: 220, failed: 12 },
    { date: 'Wed', running: 60, completed: 280, failed: 8 },
    { date: 'Thu', running: 38, completed: 250, failed: 3 },
    { date: 'Fri', running: 52, completed: 310, failed: 7 },
    { date: 'Sat', running: 20, completed: 150, failed: 1 },
    { date: 'Sun', running: 15, completed: 120, failed: 0 },
  ],
};
