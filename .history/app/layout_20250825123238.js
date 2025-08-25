import ClientLayout from '@/components/ClientLayout';
import './globals.css';

export const metadata = {
  title: 'Dashboard | Bakumia',
  description:
    'Discover a curated collection of top-quality products on the best online shopping website in Pakistan. Enjoy a seamless shopping experience with secure payments.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-red-500 text-[var(--foreground)]">
        {/* Put Sidebar, Main, Footer in another component so we can use useState otherwise will throw error*/}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
