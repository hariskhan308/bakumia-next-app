import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'Dashboard | Bakumia',
  description:
    'Discover a curated collection of top-quality products on the best online shopping website in Pakistan. Enjoy a seamless shopping experience with secure payments.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <Sidebar
        {children}
        <Footer />
      </body>
    </html>
  );
}
