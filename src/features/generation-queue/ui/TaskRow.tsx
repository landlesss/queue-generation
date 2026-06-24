import { Image, Video, MessageSquare, Mic } from 'lucide-react';
import type { GenerationTask, GenType } from '@/entities/generation-task';
import { StatusBadge } from './StatusBadge';
import { ProgressBar } from './ProgressBar';
import { TaskActions } from './TaskActions';
import { formatElapsed, formatCredits, formatProgress } from '../lib/formatEta';
import { selectQueuePosition } from '../model/selectors';
import { useQueue } from '../model/useQueue';

const TYPE_ICONS: Record<GenType, React.ElementType> = {
  image: Image,
  video: Video,
  text: MessageSquare,
  audio: Mic,
};

const TYPE_LABELS: Record<GenType, string> = {
  image: 'Изображение',
  video: 'Видео',
  text: 'Текст',
  audio: 'Аудио',
};

interface Props {
  task: GenerationTask;
}

export function TaskRow({ task }: Props) {
  const Icon = TYPE_ICONS[task.type];
  const { state } = useQueue();
  const queuePos = task.status === 'queued' ? selectQueuePosition(state.tasks, task.id) : null;

  return (
    <div
      className="flex items-center gap-4 px-4 py-3.5 rounded-2xl border mb-2 transition-colors"
      style={{ background: 'var(--c-bg-1)', borderColor: 'rgba(232,84,32,0.35)' }}
    >
      {/* Type icon */}
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: 'var(--c-bg-2)' }}
      >
        <Icon className="w-4 h-4" style={{ color: 'var(--c-fg-mute)' }} />
      </div>

      {/* Prompt + meta */}
      <div className="flex-1 min-w-0">
        <p
          className="text-[13px] font-medium truncate leading-tight mb-0.5"
          style={{ color: 'var(--c-fg)' }}
          title={task.prompt}
        >
          {task.prompt}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-[11px] font-mono px-1.5 py-0.5 rounded-md"
            style={{ background: 'var(--c-bg-2)', color: 'var(--c-accent-2)' }}
          >
            {task.model}
          </span>
          <span className="text-[11px]" style={{ color: 'var(--c-fg-mute)' }}>
            {TYPE_LABELS[task.type]}
          </span>
          {task.startedAt && task.status === 'done' && (
            <span className="text-[11px]" style={{ color: 'var(--c-fg-low)' }}>
              {formatElapsed(task.startedAt, task.completedAt)}
            </span>
          )}
          {task.status === 'failed' && task.error && (
            <span className="text-[11px] text-[#ef4444] truncate max-w-[180px]">{task.error}</span>
          )}
        </div>
      </div>

      {/* Progress bar (running only) */}
      {task.status === 'running' && (
        <div className="w-28 shrink-0">
          <ProgressBar progress={task.progress} showLabel size="sm" />
        </div>
      )}
      {task.status === 'queued' && (
        <span className="text-[11px] w-28 shrink-0 text-right font-mono" style={{ color: 'var(--c-fg-mute)' }}>
          {queuePos != null ? `#${queuePos} в очереди` : 'ожидание'}
        </span>
      )}

      {/* Credits */}
      <span
        className="text-[11px] font-mono shrink-0 w-14 text-right tabular-nums"
        style={{ color: 'var(--c-fg-mute)' }}
      >
        {formatCredits(task.credits)}
      </span>

      {/* Status badge */}
      <div className="shrink-0 w-24 flex justify-center">
        <StatusBadge status={task.status} />
      </div>

      {/* Actions */}
      <TaskActions task={task} />
    </div>
  );
}
