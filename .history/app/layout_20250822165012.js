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
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="fixed top-0 left-[14%] right-0 h-[60px] text-white z-50">
            <Header />
          </header>

          {/* Sidebar */}
          <aside className="fixed top-[60px] bottom-[60px] left-0 w-[200px] z-60">
            <Sidebar />
          </aside>

          {/* Content */}
          <main className="ml-[200px] pt-[60px] pb-[60px] flex-1 overflow-y-auto">
            <div className="p-5">{children}</div>
          </main>

          {/* Footer */}
          <footer className="fixed bottom-0 left-0 right-0 py-4 border-t border-1 text-center z-50">
            <Footer />
          </footer>
        </div>
      </body>
    </html>
  );
}
