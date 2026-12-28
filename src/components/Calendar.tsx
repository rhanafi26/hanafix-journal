'use client';

import { useMemo, useState } from 'react';
import {
  buildMonthGrid,
  formatMonthLabel,
  nextMonth,
  prevMonth,
} from '@/lib/date';
import { formatMoney } from '@/lib/format';
import DayCell from './DayCell';
import DayModal, { type Trade } from './DayModal';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type Props = {
  initialMonth: string;
  initialTrades: Trade[];
  quote: string;
};

export default function Calendar({ initialMonth, initialTrades, quote }: Props) {
  const [month, setMonth] = useState(initialMonth);
  const [trades, setTrades] = useState<Trade[]>(initialTrades);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const cells = useMemo(() => buildMonthGrid(month), [month]);

  const pnlByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of trades) {
      map.set(t.trade_date, (map.get(t.trade_date) ?? 0) + Number(t.pnl));
    }
    return map;
  }, [trades]);

  const totalPnl = useMemo(
    () => trades.reduce((sum, t) => sum + Number(t.pnl), 0),
    [trades]
  );

  async function loadMonth(m: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/trades?month=${m}`);
      const data = await res.json();
      setTrades(data.trades ?? []);
    } finally {
      setLoading(false);
    }
  }

  function goPrev() {
    const m = prevMonth(month);
    setMonth(m);
    loadMonth(m);
  }

  function goNext() {
    const m = nextMonth(month);
    setMonth(m);
    loadMonth(m);
  }

  function refresh() {
    loadMonth(month);
  }

  const selectedTrades = selectedDate
    ? trades.filter((t) => t.trade_date === selectedDate)
    : [];

  return (
    <div>
      <div className="mb-4">
        <div
          className="text-2xl md:text-3xl font-semibold"
          style={{ color: totalPnl >= 0 ? 'var(--profit)' : 'var(--loss)' }}
        >
          {formatMoney(totalPnl)}
        </div>
        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Monthly P/L
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goPrev}
          className="px-3 py-1.5 rounded-md text-sm"
          style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
        >
          ← Prev
        </button>
        <h2 className="text-lg md:text-xl font-semibold">
          {formatMonthLabel(month)}
          {loading && (
            <span className="ml-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              loading...
            </span>
          )}
        </h2>
        <button
          onClick={goNext}
          className="px-3 py-1.5 rounded-md text-sm"
          style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
        >
          Next →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium py-1"
            style={{ color: 'var(--text-muted)' }}
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {cells.map((c, i) => (
          <DayCell
            key={i}
            date={c.date}
            day={c.day}
            pnl={c.date ? pnlByDate.get(c.date) ?? null : null}
            onClick={setSelectedDate}
          />
        ))}
      </div>

      {quote && (
        <blockquote
          className="mt-8 text-center text-sm md:text-base italic"
          style={{ color: 'var(--text-muted)' }}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>
      )}

      {selectedDate && (
        <DayModal
          key={selectedDate}
          date={selectedDate}
          trades={selectedTrades}
          onClose={() => setSelectedDate(null)}
          onRefresh={refresh}
        />
      )}
    </div>
  );
}