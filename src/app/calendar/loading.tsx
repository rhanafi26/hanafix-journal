export default function Loading() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      <header className="flex items-center justify-between mb-6">
        <div className="h-7 w-40 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
        <div className="h-8 w-20 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
      </header>

      <div className="mb-4">
        <div className="h-8 w-32 rounded animate-pulse mb-1" style={{ background: 'var(--bg-elev)' }} />
        <div className="h-3 w-24 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="h-8 w-16 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
        <div className="h-6 w-32 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
        <div className="h-8 w-16 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-4 rounded animate-pulse" style={{ background: 'var(--bg-elev)' }} />
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="rounded-md min-h-[72px] md:min-h-[92px] animate-pulse"
            style={{ background: 'var(--bg-elev)' }}
          />
        ))}
      </div>
    </main>
  );
}