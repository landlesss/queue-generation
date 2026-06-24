interface Stats {
  queued: number;
  running: number;
  done: number;
  failed: number;
}

interface Props {
  stats: Stats;
}

const CARDS = [
  { key: 'queued' as const, label: 'В очереди', dot: '#8A7F78' },
  { key: 'running' as const, label: 'Идёт',     dot: '#E85420' },
  { key: 'done'   as const, label: 'Готово',    dot: '#34D399' },
  { key: 'failed' as const, label: 'Ошибка',    dot: '#FF6B6B' },
];

export function QueueStats({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {CARDS.map(({ key, label, dot }) => (
        <div
          key={key}
          className="rounded-2xl border border-[var(--c-line)] flex flex-col gap-2"
          style={{ background: 'var(--c-bg-1)', padding: '16px 18px' }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: dot }} />
            <span className="text-[13px]" style={{ color: 'var(--c-fg-mute)' }}>{label}</span>
          </div>
          <p
            className="text-[28px] leading-none tabular-nums"
            style={{ color: 'var(--c-fg)', fontFamily: 'Geist Mono, monospace', fontWeight: 700 }}
          >
            {stats[key]}
          </p>
        </div>
      ))}
    </div>
  );
}
