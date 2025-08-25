export default function Home() {
  return (
    <>
      <header className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6">
          Dashboard
        </div>
      </header>
      <main className="lg:grid-cols-2 grid-cols-1 grid gap-2 mt-3">
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6 h-[60vh]">
          table 1
        </div>
        <div className="border-[var(--card-border)] border bg-[var(--card-bg)] p-6 h-[60vh]">
          Table 2
        </div>
      </main>
    </>
  );
}
