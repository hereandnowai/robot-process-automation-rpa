export enum ActionType {
  CLICK = 'CLICK',
  TYPE = 'TYPE',
  READ_FILE = 'READ_FILE',
  WAIT = 'WAIT',
  LOOP_START = 'LOOP_START',
  LOOP_END = 'LOOP_END',
  CONDITION_IF = 'CONDITION_IF',
  CONDITION_ELSE = 'CONDITION_ELSE',
  CONDITION_END = 'CONDITION_END',
  API_CALL = 'API_CALL',
  EXTRACT_TEXT = 'EXTRACT_TEXT',
}

export interface ActionParams {
  selector?: string;
  text?: string;
  filePath?: string;
  duration?: number;
  iterations?: number;
  condition?: string;
  apiUrl?: string;
  apiKey?: string;
  variableName?: string;
}

export type ActionStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface Action {
  id: number;
  type: ActionType;
  name: string;
  params: ActionParams;
  status?: ActionStatus;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  actions: Action[];
  schedule: string | null;
}

export type BotStatus = 'idle' | 'running' | 'completed' | 'failed' | 'stopped';

export interface Bot {
  id: string;
  name: string;
  status: BotStatus;
  currentTask: string;
  lastRun: Date | null;
}

export type LogStatus = 'info' | 'success' | 'warning' | 'error';

export interface LogEntry {
  id: number;
  botId: string;
  message: string;
  timestamp: Date;
  status: LogStatus;
}
