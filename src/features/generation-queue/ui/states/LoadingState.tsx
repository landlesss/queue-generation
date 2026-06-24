export function LoadingState() {
  return (
    <div className="space-y-3">
      {/* Stats skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[var(--c-line)] p-4 h-[88px] animate-pulse"
            style={{ background: 'var(--c-bg-1)' }}
          />
        ))}
      </div>

      {/* Toolbar skeleton */}
      <div className="h-9 w-80 rounded-xl animate-pulse mb-4" style={{ background: 'var(--c-bg-2)' }} />

      {/* Row skeletons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--c-line)] p-4 flex gap-3 animate-pulse"
          style={{ background: 'var(--c-bg-1)', opacity: 1 - i * 0.12 }}
        >
          <div className="w-9 h-9 rounded-xl shrink-0" style={{ background: 'var(--c-bg-2)' }} />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 rounded-full w-2/3" style={{ background: 'var(--c-bg-2)' }} />
            <div className="h-3 rounded-full w-1/3" style={{ background: 'var(--c-bg-3)' }} />
          </div>
          <div className="w-16 h-6 rounded-full shrink-0" style={{ background: 'var(--c-bg-2)' }} />
        </div>
      ))}
    </div>
  );
}
