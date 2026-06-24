import type { GenerationTask, TaskStatus } from '@/entities/generation-task';

export function selectStats(tasks: GenerationTask[]) {
  return {
    queued: tasks.filter((t) => t.status === 'queued').length,
    running: tasks.filter((t) => t.status === 'running').length,
    done: tasks.filter((t) => t.status === 'done').length,
    failed: tasks.filter((t) => t.status === 'failed').length,
  };
}

export function selectFiltered(
  tasks: GenerationTask[],
  filter: TaskStatus | 'all',
  search: string,
  sort: 'newest' | 'oldest',
): GenerationTask[] {
  let result = tasks;

  if (filter !== 'all') {
    result = result.filter((t) => t.status === filter);
  }

  const q = search.trim().toLowerCase();
  if (q) {
    result = result.filter((t) => t.prompt.toLowerCase().includes(q));
  }

  return [...result].sort((a, b) => {
    const diff = b.createdAt.getTime() - a.createdAt.getTime();
    return sort === 'newest' ? diff : -diff;
  });
}

export function selectQueuePosition(tasks: GenerationTask[], id: string): number | null {
  const queued = tasks
    .filter((t) => t.status === 'queued')
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const idx = queued.findIndex((t) => t.id === id);
  return idx === -1 ? null : idx + 1;
}

export function selectActiveTasks(tasks: GenerationTask[]): GenerationTask[] {
  return tasks.filter((t) => t.status === 'running' || t.status === 'queued');
}

export function selectAverageProgress(tasks: GenerationTask[]): number {
  const active = selectActiveTasks(tasks);
  if (!active.length) return 0;
  const sum = active.reduce((acc, t) => acc + t.progress, 0);
  return Math.round(sum / active.length);
}
