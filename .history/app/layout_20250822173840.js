import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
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
        <div className="flex min-h-screen bg-gray-50 text-gray-900">
          {/* Sidebar */}
          <aside className="fixed top-0 left-0 h-screen w-[220px] border-r border-gray-200 bg-white shadow-sm z-40">
            <Sidebar />
          </aside>

          {/* Main wrapper (Header + Content + Footer) */}
          <div className="flex flex-col flex-1 ml-[220px]">
            {/* Header */}
            <header className="h-[60px] border-b border-gray-200 bg-white shadow-sm flex items-center px-4 sticky top-0 z-30">
              <Header />
            </header>

            {/* Content */}
            <main className="flex-1 overflow-y-auto p-6">{children}</main>

            {/* Footer */}
            <footer className="h-[60px] border-t border-gray-200 bg-white flex items-center justify-center text-sm text-gray-600">
              <Footer />
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
