import './globals.css';

export const metadata = {
  title: 'Dashboard | Bakumia',
  description:
    'Discover a curated collection of top-quality products on the best online shopping website in Pakistan. Enjoy a seamless shopping experience with secure payments.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen text-gray-900">
          <aside className="bg-[var(--sidebar-bg)] text-[var(--foreground)]">
            Sidebar
          </aside>

          <header className="bg-[var(--header-bg)]">Header</header>

          <main className="bg-[var(--content-bg)] p-6">
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-4">
              Dashboard Card
            </div>
          </main>

          <footer className="bg-[var(--footer-bg)]">Footer</footer>

          <button className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-4 py-2 rounded-lg">
            Action
          </button>
        </div>
      </body>
    </html>
  );
}
