import type { GenerationTask } from '@/entities/generation-task';

export interface QueueState {
  tasks: GenerationTask[];
  loading: boolean;
  error: string | null;
}

export type QueueAction =
  | { type: 'INIT'; tasks: GenerationTask[] }
  | { type: 'INIT_ERROR'; error: string }
  | { type: 'START_TASK'; id: string }
  | { type: 'TICK_PROGRESS'; id: string; step: number }
  | { type: 'COMPLETE_TASK'; id: string }
  | { type: 'FAIL_TASK'; id: string; error: string }
  | { type: 'CANCEL_TASK'; id: string }
  | { type: 'RETRY_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'CLEAR_DONE' };

export const initialState: QueueState = {
  tasks: [],
  loading: true,
  error: null,
};

export function queueReducer(state: QueueState, action: QueueAction): QueueState {
  switch (action.type) {
    case 'INIT':
      return { tasks: action.tasks, loading: false, error: null };

    case 'INIT_ERROR':
      return { ...state, loading: false, error: action.error };

    case 'START_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && t.status === 'queued'
            ? { ...t, status: 'running', startedAt: new Date() }
            : t,
        ),
      };

    case 'TICK_PROGRESS':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && t.status === 'running'
            ? { ...t, progress: Math.min(99, t.progress + action.step) }
            : t,
        ),
      };

    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && t.status === 'running'
            ? { ...t, status: 'done', progress: 100, completedAt: new Date() }
            : t,
        ),
      };

    case 'FAIL_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && t.status === 'running'
            ? { ...t, status: 'failed', error: action.error }
            : t,
        ),
      };

    case 'CANCEL_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && (t.status === 'running' || t.status === 'queued')
            ? { ...t, status: 'canceled' }
            : t,
        ),
      };

    case 'RETRY_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id && (t.status === 'failed' || t.status === 'canceled')
            ? {
                ...t,
                status: 'queued',
                progress: 0,
                error: undefined,
                startedAt: undefined,
                completedAt: undefined,
                createdAt: new Date(),
              }
            : t,
        ),
      };

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };

    case 'CLEAR_DONE':
      return { ...state, tasks: state.tasks.filter((t) => t.status !== 'done') };

    default:
      return state;
  }
}
