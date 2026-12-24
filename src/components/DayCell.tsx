'use client';

import { formatMoney } from '@/lib/format';

type Props = {
  date: string | null;
  day: number | null;
  pnl: number | null;
  onClick?: (date: string) => void;
};

export default function DayCell({ date, day, pnl, onClick }: Props) {
  if (!date || day === null) {
    return <div className="rounded-md" style={{ background: 'transparent' }} />;
  }

  const hasTrades = pnl !== null;
  const color = hasTrades ? (pnl! >= 0 ? 'var(--profit)' : 'var(--loss)') : 'var(--text-muted)';

  return (
    <button
      onClick={() => onClick?.(date)}
      className="rounded-md p-2 text-left flex flex-col justify-between min-h-[72px] md:min-h-[92px] transition-colors"
      style={{
        background: 'var(--bg-elev)',
        border: '1px solid var(--border)',
      }}
    >
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
        {day}
      </span>
      {hasTrades && (
        <span className="text-xs md:text-sm font-medium" style={{ color }}>
          {formatMoney(pnl!)}
        </span>
      )}
    </button>
  );
}