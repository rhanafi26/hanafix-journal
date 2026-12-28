import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { currentMonthWIB } from '@/lib/date';
import { getTradesByMonth } from '@/lib/trades';
import { getQuoteOfDayWIB } from '@/lib/quotes';
import Calendar from '@/components/Calendar';
import LogoutButton from '@/components/LogoutButton';
import type { Trade } from '@/components/DayModal';

async function CalendarContent() {
  if (!(await isAuthenticated())) {
    redirect('/login');
  }

  const month = currentMonthWIB();
  const trades = (await getTradesByMonth(month)) as Trade[];
  const quote = getQuoteOfDayWIB();

  return <Calendar initialMonth={month} initialTrades={trades} quote={quote} />;
}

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