import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { isAuthenticated } from '@/lib/auth';
import { revalidateTag } from 'next/cache';
import { isValidPnl, normalizeNote } from '@/lib/validation';

const TRADE_COLUMNS = 'id, trade_date, pnl, note, created_at';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { pnl, note } = body;

  const updates: Record<string, unknown> = {};
  if (pnl !== undefined) {
    if (!isValidPnl(pnl)) {
      return NextResponse.json({ error: 'Invalid pnl' }, { status: 400 });
    }
    updates.pnl = pnl;
  }
  if (note !== undefined) {
    updates.note = normalizeNote(note);
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('trades')
    .update(updates)
    .eq('id', id)
    .select(TRADE_COLUMNS)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (data?.trade_date) {
    revalidateTag(`trades-${data.trade_date.slice(0, 7)}`);
  }

  return NextResponse.json({ trade: data });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  const { data: existing } = await supabaseAdmin
    .from('trades')
    .select('trade_date')
    .eq('id', id)
    .single();

  const { error } = await supabaseAdmin.from('trades').delete().eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (existing?.trade_date) {
    revalidateTag(`trades-${existing.trade_date.slice(0, 7)}`);
  }

  return NextResponse.json({ ok: true });
}