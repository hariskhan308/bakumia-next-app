'use client';
import { useEffect, useState } from 'react';
import Footer from './Footer';
import Header from './Header';
import Sidebar from './Sidebar';

function ClientLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);

    // Default open if >= 992px
    if (window.innerWidth >= 992) {
      setSidebarOpen(true);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sidebar width logic
  let sidebarWidth = '0'; // default (mobile)
  if (sidebarOpen || hoverOpen) {
    sidebarWidth = 'var(--sidebar-width)';
  } else if (screenWidth >= 768) {
    sidebarWidth = '4rem';
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 bg-[var(--sidebar-bg)] border-r border-[var(--card-border)]
          transition-[width] duration-300 ease-in-out overflow-hidden`}
        style={{ width: sidebarWidth }}
        onMouseEnter={() => !sidebarOpen && setHoverOpen(true)}
        onMouseLeave={() => !sidebarOpen && setHoverOpen(false)}
      >
        <div className={sidebarWidth}>
          <Sidebar isOpen={sidebarOpen || hoverOpen} />
        </div>
      </aside>

      {/* Main wrapper */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ease-in-out`}
        style={{ marginLeft: sidebarWidth }}
      >
        {/* Header */}
        <header className="h-[60px] flex items-center px-4 sticky top-0 z-30 bg-[var(--header-bg)] border-b border-[var(--card-border)] shadow-sm">
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4">
          <div>{children}</div>
        </main>

        {/* Footer */}
        <footer className="h-[40px] flex items-center justify-center text-sm bg-[var(--footer-bg)] border-t border-[var(--card-border)] text-gray-400">
          <Footer />
        </footer>
      </div>
    </div>
  );
}

export default ClientLayout;
