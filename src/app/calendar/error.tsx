'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-xl font-semibold mb-2">Something went wrong</h1>
        <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          {error.message || 'Failed to load calendar'}
        </p>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-md text-sm font-medium text-white"
          style={{ background: 'var(--accent)' }}
        >
          Try again
        </button>
      </div>
    </main>
  );
}