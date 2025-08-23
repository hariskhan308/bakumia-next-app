'use client';
import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, sidebarOpen }) {
  console.log(sidebarOpen);
  return (
    <li>
      <Link
        href={link}
        className="flex items-center gap-2 px-3 py-2 text-white hover:bg-gray-700 rounded-md"
      >
        <Icon className="h-4 w-4" />
        {/* 👇 show/hide based on sidebarOpen */}
        {sidebarOpen && <span className="whitespace-nowrap">{title}</span>}
      </Link>
    </li>
  );
}
