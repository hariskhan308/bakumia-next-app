export default function Home() {
  return (
    <>
      <header className="grid grid-cols-3 gap-2 ">
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6">
          Dashboard
        </div>
      </header>
      <main className="grid-cols-2 grid gap-2 mt-3">
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6 h-[60vh]">
          table 1
        </div>
        <div className="border-[var(--card-border)] border bg-[var-(--sidebar-bg)] p-6 h-[60vh]">
          Table 2
        </div>
      </main>
    </>
  );
}
