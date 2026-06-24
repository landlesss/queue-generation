import { cn } from '@/shared/lib/utils';
import type { TaskStatus } from '@/entities/generation-task';

const CONFIG: Record<TaskStatus, { label: string; className: string }> = {
  queued: {
    label: 'В очереди',
    className: 'bg-[var(--c-bg-2)] text-[var(--c-fg-mute)] border border-[var(--c-line)]',
  },
  running: {
    label: 'Идёт',
    className: 'bg-[rgba(232,84,32,0.12)] text-[#E85420] border border-[rgba(232,84,32,0.25)]',
  },
  done: {
    label: 'Готово',
    className: 'bg-[rgba(7, 8, 8, 0.12)] text-[#22c55e] border border-[rgba(34,197,94,0.25)]',
  },
  failed: {
    label: 'Ошибка',
    className: 'bg-[rgba(239,68,68,0.12)] text-[#ef4444] border border-[rgba(239,68,68,0.25)]',
  },
  canceled: {
    label: 'Отменено',
    className: 'bg-[var(--c-bg-2)] text-[var(--c-fg-low)] border border-[var(--c-line)]',
  },
};

interface Props {
  status: TaskStatus;
  className?: string;
}

export function StatusBadge({ status, className }: Props) {
  const { label, className: colorClass } = CONFIG[status];
  return (
    <span
      className={cn(
        'inline-flex items-center px-[10px] py-[5px] rounded-[8px] text-[11px] font-medium whitespace-nowrap',
        colorClass,
        className,
      )}
    >
      {status === 'running' && (
        <span className="mr-1 w-1.5 h-1.5 rounded-full bg-[#E85420] animate-pulse" />
      )}
      {label}
    </span>
  );
}
