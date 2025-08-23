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
        className={`fixed top-0 left-0 h-screen z-40 bg-[var(--sidebar-bg)] border-r border-[var(--card-border)]
          transition-all duration-300 ease-in-out`}
        onMouseEnter={() => setSidebarOpen(true)}
        onMouseLeave={() => setSidebarOpen(false)}
        style={{ width: sidebarOpen ? '16rem' : '4rem' }} // w-64 vs w-16
      >
        <Sidebar isOpen={sidebarOpen} />
      </aside>

      {/* Main wrapper */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ease-in-out`}
        style={{ marginLeft: sidebarOpen ? '16rem' : '4rem' }}
      >
        <header className="h-[60px] flex items-center px-4 sticky top-0 z-30 bg-[var(--header-bg)] border-b border-[var(--card-border)] shadow-sm">
          <Header />
        </header>

        <main className="flex-1 overflow-y-auto p-4">{children}</main>

        <footer className="h-[40px] flex items-center justify-center text-sm bg-[var(--footer-bg)] border-t border-[var(--card-border)] text-gray-400">
          <Footer />
        </footer>
      </div>
    </div>
  );
}

export default ClientLayout;
