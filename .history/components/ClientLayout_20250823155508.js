'use client';
import { useState } from 'react';
import Footer from './Footer';
import Header from './Header';
import Sidebar from './Sidebar';

function ClientLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`
          bg-[var(--sidebar-bg)]
          h-screen z-40
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-16'}
        `}
        onMouseEnter={() => setSidebarOpen(true)}
        onMouseLeave={() => setSidebarOpen(false)}
      >
        <Sidebar isOpen={sidebarOpen} />
      </aside>

      {/* Main Section */}
      <div className="flex flex-col flex-1 ml-16">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[var(--header-bg)]">
          <Header />
        </header>

        {/* Content */}
        <main className="flex-1 bg-[var(--content-bg)] p-4">{children}</main>

        {/* Footer */}
        <footer className="bg-[var(--footer-bg)]">
          <Footer />
        </footer>
      </div>
    </div>
  );
}

export default ClientLayout;
