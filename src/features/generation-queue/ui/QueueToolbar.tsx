import { Search, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/lib/utils';
import type { TaskStatus } from '@/entities/generation-task';

type FilterValue = TaskStatus | 'all';
type SortValue = 'newest' | 'oldest';

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'queued', label: 'В очереди' },
  { value: 'running', label: 'Идёт' },
  { value: 'done', label: 'Готово' },
  { value: 'failed', label: 'Ошибка' },
  { value: 'canceled', label: 'Отменено' },
];

const SORTS: { value: SortValue; label: string }[] = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' },
];

interface Props {
  filter: FilterValue;
  onFilterChange: (v: FilterValue) => void;
  sort: SortValue;
  onSortChange: (v: SortValue) => void;
  search: string;
  onSearchChange: (v: string) => void;
}

export function QueueToolbar({ filter, onFilterChange, sort, onSortChange, search, onSearchChange }: Props) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sortOpen) return;
    const h = (e: MouseEvent) => {
      if (!sortRef.current?.contains(e.target as Node)) setSortOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [sortOpen]);

  return (
    <div className="flex flex-col gap-3 mb-4">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={cn(
              'px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors shrink-0',
              filter === value
                ? 'bg-[#E85420] text-white'
                : 'bg-[var(--c-bg-2)] text-[var(--c-fg-mute)] hover:text-[var(--c-fg)] border border-[var(--c-line)]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="relative" ref={sortRef}>
          <button
            onClick={() => setSortOpen((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] border border-[var(--c-line)] bg-[var(--c-bg-1)] text-[var(--c-fg-dim)] hover:text-[var(--c-fg)] transition-colors"
          >
            <span>{SORTS.find((s) => s.value === sort)?.label}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--c-fg-mute)]" />
          </button>
          {sortOpen && (
            <div className="absolute top-full left-0 mt-1 w-44 rounded-xl border border-[var(--c-line)] bg-[var(--c-bg-1)] shadow-lg z-50 overflow-hidden">
              {SORTS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => { onSortChange(value); setSortOpen(false); }}
                  className={cn(
                    'w-full text-left px-3 py-2.5 text-[13px] transition-colors',
                    sort === value
                      ? 'text-[#E85420] bg-[rgba(232,84,32,0.08)]'
                      : 'text-[var(--c-fg-dim)] hover:bg-[var(--c-bg-2)]',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--c-fg-mute)]" />
          <input
            type="text"
            placeholder="Поиск по промпту..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-2 rounded-xl text-[13px] border border-[var(--c-line)] bg-[var(--c-bg-1)] text-[var(--c-fg)] placeholder:text-[var(--c-fg-mute)] outline-none focus:border-[rgba(232,84,32,0.4)] transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
