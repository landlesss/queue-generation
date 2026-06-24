import { AlertTriangle } from 'lucide-react';

interface Props {
  error: string;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: 'rgba(239,68,68,0.1)' }}
      >
        <AlertTriangle className="w-6 h-6 text-[#ef4444]" />
      </div>
      <p className="text-[15px] font-semibold mb-1" style={{ color: 'var(--c-fg)' }}>
        Не удалось загрузить очередь
      </p>
      <p className="text-[13px] mb-5 max-w-xs" style={{ color: 'var(--c-fg-mute)' }}>
        {error}
      </p>
      <button
        onClick={onRetry}
        className="px-4 py-2 rounded-xl text-[13px] font-medium text-white transition-opacity hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #E85420, #ff7a3d)' }}
      >
        Повторить
      </button>
    </div>
  );
}
