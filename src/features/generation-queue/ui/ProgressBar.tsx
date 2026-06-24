import { cn } from '@/shared/lib/utils';

interface Props {
  progress: number; // 0–100
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function ProgressBar({ progress, className, showLabel = false, size = 'md' }: Props) {
  const pct = Math.min(100, Math.max(0, progress));
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(
          'flex-1 rounded-full overflow-hidden',
          size === 'sm' ? 'h-[5px]' : 'h-[5px]',
          'bg-[#221C19]',
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #E85420, #ff7a3d)',
          }}
        />
      </div>
      {showLabel && (
        <span className="text-[11px] font-mono tabular-nums shrink-0 text-[var(--c-fg-mute)] w-8 text-right">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
