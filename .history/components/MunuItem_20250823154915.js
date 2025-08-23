import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, sidebarOpen }) {
  return (
    <li>
      <Link
        href={link}
        className="flex items-center gap-3 rounded-md px-3 py-2 text-white hover:bg-gray-700 transition-colors"
      >
        <Icon className="h-5 w-5 flex-shrink-0" />
        {sidebarOpen && <span className="whitespace-nowrap">{title}</span>}
      </Link>
    </li>
  );
}
