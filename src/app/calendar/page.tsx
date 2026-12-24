import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';
import { currentMonthWIB } from '@/lib/date';
import Calendar from '@/components/Calendar';
import LogoutButton from '@/components/LogoutButton';
import type { Trade } from '@/components/DayModal';


// Komponen ini membaca cookie dan database, harus berada di dalam Suspense
async function CalendarContent() {
  if (!(await isAuthenticated())) {
    redirect('/login');
  }

  const month = currentMonthWIB();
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

  const trades = (data ?? []) as Trade[];

  return <Calendar initialMonth={month} initialTrades={trades} />;
}

export const instant = false; 

// Halaman utama tidak membaca data runtime, dapat di-prerender sebagai shell statis
export default function CalendarPage() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-xl md:text-2xl font-semibold">Hanafix Journal</h1>
        <LogoutButton />
      </header>
      <Suspense fallback={<p style={{ color: 'var(--text-muted)' }}>Loading...</p>}>
        <CalendarContent />
      </Suspense>
    </main>
  );
}