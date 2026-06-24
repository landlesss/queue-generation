import { useState, useEffect } from 'react';
import { useNavigate } from '@/shared/routing';
import { useQueue } from '../model/useQueue';
import { selectActiveTasks, selectAverageProgress } from '../model/selectors';
import type { GenType, GenerationTask } from '@/entities/generation-task';

const TYPE_CHAR: Record<GenType, string> = {
  image: '◐',
  video: '▷',
  text: '💬',
  audio: '♪',
};

function SpinnerCircle() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="animate-spin shrink-0"
      style={{ animationDuration: '1.2s' }}
    >
      <circle cx="9" cy="9" r="7" stroke="#E85420" strokeWidth="2" strokeOpacity="0.25" />
      <path d="M9 2a7 7 0 0 1 7 7" stroke="#E85420" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Thumb({ type }: { type: GenType }) {
  return (
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: 8,
        background: 'linear-gradient(135deg, #3B1A0A 0%, #1A1614 71%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontSize: 12,
        color: '#FF7A3D',
      }}
    >
      {TYPE_CHAR[type]}
    </div>
  );
}

function ProgressFill({ progress }: { progress: number }) {
  return (
    <div
      style={{
        height: 4,
        borderRadius: 999,
        background: '#221C19',
        overflow: 'hidden',
        flex: 1,
      }}
    >
      <div
        style={{
          height: '100%',
          borderRadius: 999,
          width: `${Math.min(100, progress)}%`,
          background: 'linear-gradient(135deg, #E85420 0%, #FF7A3D 71%)',
          transition: 'width 0.3s',
        }}
      />
    </div>
  );
}

function TaskRow({ task }: { task: GenerationTask }) {
  const isQueued = task.status === 'queued';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Thumb type={task.type} />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            fontFamily: 'Geist, sans-serif',
            fontSize: 12,
            fontWeight: 400,
            color: '#C8BEB6',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {task.prompt}
        </span>
        {!isQueued && <ProgressFill progress={task.progress} />}
      </div>
      {isQueued ? (
        <span
          style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: 11,
            fontWeight: 400,
            color: '#8A7F78',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          в очереди
        </span>
      ) : (
        <span
          style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: 11,
            fontWeight: 500,
            color: '#FF7A3D',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            minWidth: 28,
            textAlign: 'right',
          }}
        >
          {Math.round(task.progress)}%
        </span>
      )}
    </div>
  );
}

// Collapsed pill state
function CollapsedPill({ count, avgProgress, onExpand }: { count: number; avgProgress: number; onExpand: () => void }) {
  return (
    <button
      onClick={onExpand}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 14px',
        background: '#1A1614',
        border: '1px solid rgba(232,84,32,0.35)',
        borderRadius: 999,
        boxShadow: '0px 16px 40px -4px rgba(0,0,0,0.55), 0px 0px 30px -6px rgba(232,84,33,0.18)',
        cursor: 'pointer',
        outline: 'none',
      }}
    >
      <SpinnerCircle />
      <span style={{ fontFamily: 'Geist, sans-serif', fontSize: 13, fontWeight: 600, color: '#F6EFE9' }}>
        {count} {count === 1 ? 'генерация' : count < 5 ? 'генерации' : 'генераций'}
      </span>
      <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, fontWeight: 400, color: '#8A7F78' }}>
        · {avgProgress}%
      </span>
    </button>
  );
}

export function GenerationStatusBar() {
  const { state } = useQueue();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const active = selectActiveTasks(state.tasks);
  const avgProgress = selectAverageProgress(state.tasks);

  // Auto-expand when new tasks appear
  useEffect(() => {
    if (active.length > 0) setCollapsed(false);
  }, [active.length]);

  if (state.loading || active.length === 0) return null;

  const preview = active.slice(0, 3);

  if (collapsed) {
    return (
      <div className="era-status-bar fixed z-50" style={{ bottom: 24, right: 24 }}>
        <CollapsedPill count={active.length} avgProgress={avgProgress} onExpand={() => setCollapsed(false)} />
      </div>
    );
  }

  return (
    <>
      <style>{`
        @media (max-width: 480px) {
          .era-status-bar {
            left: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            width: 100% !important;
            border-radius: 16px 16px 0 0 !important;
          }
        }
      `}</style>
      <div
        className="era-status-bar fixed z-50"
        style={{
          bottom: 24,
          right: 24,
          width: 332,
          background: '#1A1614',
          border: '1px solid rgba(232,84,32,0.35)',
          borderRadius: 18,
          boxShadow: '0px 16px 40px -4px rgba(0,0,0,0.55), 0px 0px 30px -6px rgba(232,84,33,0.18)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 12px 12px 14px' }}>
          <SpinnerCircle />
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <span style={{ fontFamily: 'Geist, sans-serif', fontSize: 13, fontWeight: 600, color: '#F6EFE9' }}>
              Генерации идут
            </span>
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, fontWeight: 400, color: '#8A7F78' }}>
              {active.length} активны · {avgProgress}%
            </span>
          </div>
          <button
            onClick={() => setCollapsed(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 2px', lineHeight: 1 }}
          >
            <span style={{ fontFamily: 'Geist, sans-serif', fontSize: 14, color: '#8A7F78' }}>⌄</span>
          </button>
        </div>

        {/* Task list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '2px 14px 10px' }}>
          {preview.map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: '1px solid #2D2420',
            padding: '11px 0',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <button
            onClick={() => navigate('/queue')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, padding: 0 }}
          >
            <span style={{ fontFamily: 'Geist, sans-serif', fontSize: 13, fontWeight: 500, color: '#FF7A3D' }}>
              Открыть очередь
            </span>
            <span style={{ fontFamily: 'Geist, sans-serif', fontSize: 13, fontWeight: 400, color: '#FF7A3D' }}>
              →
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
