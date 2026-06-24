import { Inbox } from 'lucide-react';

interface Props {
  isFiltered?: boolean;
}

export function EmptyState({ isFiltered = false }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: 'var(--c-bg-2)' }}
      >
        <Inbox className="w-6 h-6" style={{ color: 'var(--c-fg-mute)' }} />
      </div>
      <p className="text-[15px] font-semibold mb-1" style={{ color: 'var(--c-fg)' }}>
        {isFiltered ? 'Нет задач по фильтру' : 'Очередь пуста'}
      </p>
      <p className="text-[13px]" style={{ color: 'var(--c-fg-mute)' }}>
        {isFiltered
          ? 'Попробуйте изменить фильтры или поисковый запрос'
          : 'Запустите генерацию — задачи появятся здесь'}
      </p>
    </div>
  );
}
