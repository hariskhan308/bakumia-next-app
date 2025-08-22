import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link }) {
  return (
    <li>
      <Link
        href={link}
        className="flex items-center gap-2 rounded-md px-3 py-2 text-gray-200 hover:bg-gray-700"
      >
        <Icon className="h-4 w-4" />
        <span>{title}</span>
      </Link>
    </li>
  );
}
