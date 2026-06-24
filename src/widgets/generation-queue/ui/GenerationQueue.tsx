import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useQueue, selectStats, selectFiltered } from '@/features/generation-queue';
import { useDebounce } from '@/shared/lib/useDebounce';
import { QueueStats } from '@/features/generation-queue/ui/QueueStats';
import { QueueToolbar } from '@/features/generation-queue/ui/QueueToolbar';
import { TaskRow } from '@/features/generation-queue/ui/TaskRow';
import { TaskCard } from '@/features/generation-queue/ui/TaskCard';
import { EmptyState } from '@/features/generation-queue/ui/states/EmptyState';
import { LoadingState } from '@/features/generation-queue/ui/states/LoadingState';
import { ErrorState } from '@/features/generation-queue/ui/states/ErrorState';
import type { TaskStatus } from '@/entities/generation-task';

type FilterValue = TaskStatus | 'all';
type SortValue = 'newest' | 'oldest';

export function GenerationQueue() {
  const { state, clearDone } = useQueue();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [sort, setSort] = useState<SortValue>('newest');
  const [rawSearch, setRawSearch] = useState('');
  const search = useDebounce(rawSearch, 280);

  if (state.loading) return <LoadingState />;
  if (state.error) return <ErrorState error={state.error} onRetry={() => window.location.reload()} />;

  const stats = selectStats(state.tasks);
  const filtered = selectFiltered(state.tasks, filter, search, sort);
  const hasDone = state.tasks.some((t) => t.status === 'done');
  const isFiltered = filter !== 'all' || search.trim() !== '';

  return (
    <div className="w-full px-4 py-8 lg:px-40 lg:pb-20 lg:pt-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1
            className="text-[28px] font-bold leading-tight tracking-tight"
            style={{ color: 'var(--c-fg)' }}
          >
            Очередь генераций
          </h1>
          <p className="text-[14px] mt-1" style={{ color: 'var(--c-fg-mute)' }}>
            Все ваши задачи в реальном времени
          </p>
        </div>
        {hasDone && (
          <button
            onClick={clearDone}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors border border-[var(--c-line)] bg-[var(--c-bg-1)] text-[var(--c-fg-dim)] hover:text-[var(--c-fg)] hover:border-[rgba(232,84,32,0.3)] shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Очистить готовые
          </button>
        )}
      </div>

      {/* Stats */}
      <QueueStats stats={stats} />

      {/* Toolbar */}
      <QueueToolbar
        filter={filter}
        onFilterChange={setFilter}
        sort={sort}
        onSortChange={setSort}
        search={rawSearch}
        onSearchChange={setRawSearch}
      />

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState isFiltered={isFiltered} />
      ) : (
        <>
          {/* Desktop rows */}
          <div className="hidden lg:block">
            {filtered.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </div>
          {/* Mobile cards */}
          <div className="lg:hidden">
            {filtered.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
