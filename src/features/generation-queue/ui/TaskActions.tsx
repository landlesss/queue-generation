import { X, RefreshCw, Download, MoreHorizontal, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/lib/utils';
import type { GenerationTask } from '@/entities/generation-task';
import { useQueue } from '../model/useQueue';

interface Props {
  task: GenerationTask;
  compact?: boolean;
}

export function TaskActions({ task, compact = false }: Props) {
  const { cancelTask, retryTask, deleteTask } = useQueue();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const btnCls = cn(
    'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-colors',
    'border border-[var(--c-line)] bg-[var(--c-bg-1)] text-[var(--c-fg-dim)]',
    'hover:border-[rgba(232,84,32,0.3)] hover:text-[var(--c-fg)]',
  );

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      {(task.status === 'queued' || task.status === 'running') && (
        <button className={btnCls} onClick={() => cancelTask(task.id)} title="Отменить">
          <X className="w-3 h-3" />
          {!compact && <span>Отмена</span>}
        </button>
      )}

      {(task.status === 'failed' || task.status === 'canceled') && (
        <button className={btnCls} onClick={() => retryTask(task.id)} title="Повторить">
          <RefreshCw className="w-3 h-3" />
          {!compact && <span>Повторить</span>}
        </button>
      )}

      {task.status === 'done' && (
        <button className={btnCls} title="Скачать">
          <Download className="w-3 h-3" />
          {!compact && <span>Скачать</span>}
        </button>
      )}

      {/* «…» menu */}
      <div className="relative" ref={menuRef}>
        <button
          className={cn(btnCls, 'px-2')}
          onClick={() => setMenuOpen((v) => !v)}
          title="Ещё"
        >
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-full mt-1 w-36 rounded-xl border border-[var(--c-line)] bg-[var(--c-bg-1)] shadow-lg z-50 overflow-hidden"
          >
            <button
              className="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] text-red-500 hover:bg-[rgba(239,68,68,0.08)] transition-colors"
              onClick={() => { deleteTask(task.id); setMenuOpen(false); }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Удалить
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
