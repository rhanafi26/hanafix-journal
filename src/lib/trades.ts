import { supabaseAdmin } from '@/lib/supabase';

const TRADE_COLUMNS = 'id, trade_date, pnl, note, created_at';

export async function getTradesByMonth(month: string) {
  const start = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const nextM = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`;

  const { data } = await supabaseAdmin
    .from('trades')
    .select(TRADE_COLUMNS)
    .gte('trade_date', start)
    .lt('trade_date', nextM)
    .order('trade_date', { ascending: true })
    .order('created_at', { ascending: true });

  return data ?? [];
}