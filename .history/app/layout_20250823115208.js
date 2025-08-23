'use client';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import { useState } from 'react';
import './globals.css';

export const metadata = {
  title: 'Dashboard | Bakumia',
  description:
    'Discover a curated collection of top-quality products on the best online shopping website in Pakistan. Enjoy a seamless shopping experience with secure payments.',
};

export default function RootLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)]">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="fixed top-0 left-0 h-screen w-[var(--sidebar-width)] z-40 bg-[var(--sidebar-bg)] border-r border-[var(--card-border)]">
            <Sidebar />
          </aside>

          {/* Main wrapper (Header + Content + Footer) */}
          <div className="flex flex-col flex-1 ml-[210px]">
            {/* Header */}
            <header className="h-[60px] flex items-center px-4 sticky top-0 z-30 bg-[var(--header-bg)] border-b border-[var(--card-border)] shadow-sm">
              <Header
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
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
      </body>
    </html>
  );
}
