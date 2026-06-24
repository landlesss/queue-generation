import { Image, Video, MessageSquare, Mic } from 'lucide-react';
import type { GenerationTask, GenType } from '@/entities/generation-task';
import { StatusBadge } from './StatusBadge';
import { ProgressBar } from './ProgressBar';
import { TaskActions } from './TaskActions';
import { formatCredits } from '../lib/formatEta';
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

export function TaskCard({ task }: Props) {
  const Icon = TYPE_ICONS[task.type];
  const { state } = useQueue();
  const queuePos = task.status === 'queued' ? selectQueuePosition(state.tasks, task.id) : null;

  return (
    <div
      className="rounded-2xl border p-4 mb-3"
      style={{ background: 'var(--c-bg-1)', borderColor: 'rgba(232,84,32,0.35)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--c-bg-2)' }}
          >
            <Icon className="w-3.5 h-3.5" style={{ color: 'var(--c-fg-mute)' }} />
          </div>
          <span className="text-[12px]" style={{ color: 'var(--c-fg-mute)' }}>
            {TYPE_LABELS[task.type]}
          </span>
          <span
            className="text-[11px] font-mono px-1.5 py-0.5 rounded-md"
            style={{ background: 'var(--c-bg-2)', color: 'var(--c-accent-2)' }}
          >
            {task.model}
          </span>
        </div>
        <StatusBadge status={task.status} />
      </div>

      {/* Prompt */}
      <p
        className="text-[13px] leading-snug mb-3 line-clamp-2"
        style={{ color: 'var(--c-fg)' }}
      >
        {task.prompt}
      </p>

      {/* Error */}
      {task.status === 'failed' && task.error && (
        <p className="text-[12px] text-[#ef4444] mb-3">{task.error}</p>
      )}

      {/* Progress */}
      {task.status === 'running' && (
        <div className="mb-3">
          <ProgressBar progress={task.progress} showLabel />
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono" style={{ color: 'var(--c-fg-low)' }}>
            {formatCredits(task.credits)}
          </span>
          {queuePos != null && (
            <span className="text-[11px] font-mono" style={{ color: 'var(--c-fg-mute)' }}>
              #{queuePos} в очереди
            </span>
          )}
        </div>
        <TaskActions task={task} compact />
      </div>
    </div>
  );
}
