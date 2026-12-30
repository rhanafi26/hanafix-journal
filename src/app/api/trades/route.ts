import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { isAuthenticated } from '@/lib/auth';
import { revalidateTag } from 'next/cache';
import { isValidDateStr, isValidPnl, normalizeNote } from '@/lib/validation';

const TRADE_COLUMNS = 'id, trade_date, pnl, note, created_at';

export async function GET(req: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const month = searchParams.get('month');
  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    return NextResponse.json({ error: 'Invalid month' }, { status: 400 });
  }

  const start = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const nextMonth = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`;

  const { data, error } = await supabaseAdmin
    .from('trades')
    .select(TRADE_COLUMNS)
    .gte('trade_date', start)
    .lt('trade_date', nextMonth)
    .order('trade_date', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ trades: data });
}

export async function POST(req: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { trade_date, pnl, note } = body;

  if (!isValidDateStr(trade_date) || !isValidPnl(pnl)) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('trades')
    .insert({ trade_date, pnl, note: normalizeNote(note) })
    .select(TRADE_COLUMNS)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const month = trade_date.slice(0, 7);
  revalidateTag(`trades-${month}`);

  return NextResponse.json({ trade: data });
}