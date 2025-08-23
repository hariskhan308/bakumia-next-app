'use client';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import { useState } from 'react';
import './globals.css';
import ClientLayout from '@/components/ClientLayout';

export const metadata = {
  title: 'Dashboard | Bakumia',
  description:
    'Discover a curated collection of top-quality products on the best online shopping website in Pakistan. Enjoy a seamless shopping experience with secure payments.',
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)]">
<ClientLayout>{}</ClientLayout>
      </body>
    </html>
  );
}
