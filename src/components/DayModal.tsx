'use client';

import { useState } from 'react';
import { formatMoney } from '@/lib/format';

export type Trade = {
  id: string;
  trade_date: string;
  pnl: number;
  note: string;
  created_at: string;
};

type Props = {
  date: string;
  trades: Trade[];
  onClose: () => void;
  onRefresh: () => void;
  onOptimisticAdd: (t: Trade) => void;
  onOptimisticDelete: (id: string) => void;
};

export default function DayModal({
  date,
  trades,
  onClose,
  onRefresh,
  onOptimisticAdd,
  onOptimisticDelete,
}: Props) {
  const [pnl, setPnl] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function addTrade(e: React.FormEvent) {
    e.preventDefault();
    const val = parseFloat(pnl);
    if (Number.isNaN(val)) {
      setError('Invalid P/L');
      return;
    }
    setSaving(true);
    setError('');

    const tempId = `temp-${Date.now()}`;
    const optimistic: Trade = {
      id: tempId,
      trade_date: date,
      pnl: val,
      note,
      created_at: new Date().toISOString(),
    };
    onOptimisticAdd(optimistic);
    setPnl('');
    setNote('');

    try {
      const res = await fetch('/api/trades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trade_date: date, pnl: val, note }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        onOptimisticDelete(tempId);
        setError(d.error || 'Failed to save');
        setPnl(String(val));
        setNote(note);
        return;
      }
      onRefresh();
    } catch {
      onOptimisticDelete(tempId);
      setError('Network error');
      setPnl(String(val));
      setNote(note);
    } finally {
      setSaving(false);
    }
  }

  async function deleteTrade(id: string) {
    if (id.startsWith('temp-')) return;
    onOptimisticDelete(id);
    try {
      const res = await fetch(`/api/trades/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        onRefresh();
      }
    } catch {
      onRefresh();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      style={{ background: 'rgba(0,0,0,0.6)' }}
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-lg rounded-t-xl md:rounded-xl p-4 md:p-6 max-h-[85vh] overflow-y-auto"
        style={{ background: 'var(--bg-elev)', border: '1px solid var(--border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">{date}</h2>
          <button onClick={onClose} className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Close
          </button>
        </div>

        {trades.length === 0 ? (
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
            No trades yet.
          </p>
        ) : (
          <ul className="space-y-2 mb-6">
            {trades.map((t) => (
              <li
                key={t.id}
                className="rounded-md p-3 flex items-start justify-between gap-3"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
              >
                <div className="min-w-0">
                  <div
                    className="font-medium"
                    style={{ color: t.pnl >= 0 ? 'var(--profit)' : 'var(--loss)' }}
                  >
                    {formatMoney(t.pnl)}
                  </div>
                  {t.note && (
                    <p className="text-sm mt-1 break-words" style={{ color: 'var(--text-muted)' }}>
                      {t.note}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteTrade(t.id)}
                  className="text-xs shrink-0"
                  style={{ color: 'var(--loss)' }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={addTrade} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">P/L (USD)</label>
            <input
              type="number"
              step="0.01"
              value={pnl}
              onChange={(e) => setPnl(e.target.value)}
              required
              placeholder="e.g. 12.50 or -8.00"
              className="w-full rounded-md px-3 py-2 outline-none"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              maxLength={500}
              placeholder="Reason / setup"
              className="w-full rounded-md px-3 py-2 outline-none resize-none"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: 'var(--loss)' }}>
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-md py-2 font-medium text-white disabled:opacity-60"
            style={{ background: 'var(--accent)' }}
          >
            {saving ? 'Saving...' : 'Add trade'}
          </button>
        </form>
      </div>
    </div>
  );
}