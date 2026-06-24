import { createContext, useContext, useReducer, useEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { GenerationTask } from '@/entities/generation-task';
import { seedTasks } from '@/entities/generation-task';
import { queueReducer, initialState } from './queueReducer';
import type { QueueState, QueueAction } from './queueReducer';
import { createQueueEngine } from './queueEngine';

interface QueueContextValue {
  state: QueueState;
  cancelTask: (id: string) => void;
  retryTask: (id: string) => void;
  deleteTask: (id: string) => void;
  clearDone: () => void;
}

const QueueContext = createContext<QueueContextValue | null>(null);

const STORAGE_KEY = 'era2_queue_v1';

function serializeTasks(tasks: GenerationTask[]) {
  return tasks.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    startedAt: t.startedAt?.toISOString(),
    completedAt: t.completedAt?.toISOString(),
  }));
}

function deserializeTasks(raw: ReturnType<typeof serializeTasks>): GenerationTask[] {
  return raw.map((t) => ({
    ...t,
    createdAt: new Date(t.createdAt),
    startedAt: t.startedAt ? new Date(t.startedAt) : undefined,
    completedAt: t.completedAt ? new Date(t.completedAt) : undefined,
    // running tasks interrupted by reload → back to queued
    status: t.status === 'running' ? 'queued' : t.status,
    progress: t.status === 'running' ? 0 : t.progress,
  })) as GenerationTask[];
}

export function QueueProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(queueReducer, initialState);
  const tasksRef = useRef<GenerationTask[]>([]);

  // Keep ref in sync for the engine
  useEffect(() => {
    tasksRef.current = state.tasks;
  });

  // Init: load from localStorage or use seed, with simulated loading delay
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ReturnType<typeof serializeTasks>;
          dispatch({ type: 'INIT', tasks: deserializeTasks(parsed) });
        } else {
          dispatch({ type: 'INIT', tasks: seedTasks });
        }
      } catch {
        // Corrupt storage — fall back to seed
        dispatch({ type: 'INIT', tasks: seedTasks });
      }
    }, 650);

    return () => clearTimeout(timer);
  }, []);

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    if (!state.loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeTasks(state.tasks)));
    }
  }, [state.tasks, state.loading]);

  // Start engine after init
  useEffect(() => {
    if (state.loading) return;
    const engine = createQueueEngine(() => tasksRef.current, dispatch);
    engine.start();
    return () => engine.stop();
  }, [state.loading]);

  const cancelTask = useCallback((id: string) => dispatch({ type: 'CANCEL_TASK', id }), []);
  const retryTask = useCallback((id: string) => dispatch({ type: 'RETRY_TASK', id }), []);
  const deleteTask = useCallback((id: string) => dispatch({ type: 'DELETE_TASK', id }), []);
  const clearDone = useCallback(() => dispatch({ type: 'CLEAR_DONE' }), []);

  return (
    <QueueContext.Provider value={{ state, cancelTask, retryTask, deleteTask, clearDone }}>
      {children}
    </QueueContext.Provider>
  );
}

export function useQueueContext(): QueueContextValue {
  const ctx = useContext(QueueContext);
  if (!ctx) throw new Error('useQueueContext must be used inside QueueProvider');
  return ctx;
}
