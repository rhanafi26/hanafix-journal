import { cacheLife, cacheTag } from 'next/cache';
import { supabaseAdmin } from '@/lib/supabase';

export async function getTradesByMonth(month: string) {
  'use cache';
  cacheLife('minutes'); // data trade jarang berubah, cache beberapa menit sudah cukup
  cacheTag(`trades-${month}`);

  const start = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const nextM = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`;

  const { data } = await supabaseAdmin
    .from('trades')
    .select('*')
    .gte('trade_date', start)
    .lt('trade_date', nextM)
    .order('trade_date', { ascending: true })
    .order('created_at', { ascending: true });

  return data ?? [];
}