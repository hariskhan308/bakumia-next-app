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
      <body className="bg-[var(--background)] text-[var(--foreground)]">
        {/* I use another component (ClientLayout) for Sidebar, Main content, and Footer,
        because RootLayout must be a server component in Next.js,
        and we need a client component to use useState for interactive UI like sidebar toggle     */}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
