import type { GenerationTask } from '@/entities/generation-task';
import type { QueueAction } from './queueReducer';

const MAX_CONCURRENT = 2;
const TICK_MS = 500;

const DURATION_MS: Record<string, number> = {
  text: 10000,
  image: 16000,
  audio: 28000,
  video: 42000,
};

const FAIL_ERRORS = [
  'Недостаточно кредитов',
  'Превышено время ожидания',
  'Модель временно недоступна',
  'Внутренняя ошибка сервера',
  'Соединение прервано',
];

function randomError(): string {
  return FAIL_ERRORS[Math.floor(Math.random() * FAIL_ERRORS.length)];
}

export function createQueueEngine(
  getState: () => GenerationTask[],
  dispatch: (action: QueueAction) => void,
) {
  let intervalId: ReturnType<typeof setInterval> | null = null;

  function tick() {
    const tasks = getState();
    const running = tasks.filter((t) => t.status === 'running');
    const queued = tasks
      .filter((t) => t.status === 'queued')
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

    // Fill empty slots
    const slots = MAX_CONCURRENT - running.length;
    if (slots > 0) {
      queued.slice(0, slots).forEach((t) => dispatch({ type: 'START_TASK', id: t.id }));
    }

    // Tick progress for running tasks
    running.forEach((task) => {
      // ~15% total failure rate distributed across ticks
      const failChance = TICK_MS / (DURATION_MS[task.type] ?? 16000) * 0.15;
      if (Math.random() < failChance) {
        dispatch({ type: 'FAIL_TASK', id: task.id, error: randomError() });
        return;
      }

      const duration = DURATION_MS[task.type] ?? 16000;
      const baseStep = (100 / duration) * TICK_MS;
      const step = baseStep * (0.7 + Math.random() * 0.6); // ±30% jitter

      if (task.progress + step >= 100) {
        dispatch({ type: 'COMPLETE_TASK', id: task.id });
      } else {
        dispatch({ type: 'TICK_PROGRESS', id: task.id, step });
      }
    });
  }

  return {
    start() {
      if (intervalId) return;
      intervalId = setInterval(tick, TICK_MS);
    },
    stop() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
  };
}
