import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MenuItem({ title, icon: Icon, link, isOpen }) {
  const path = usePathname();

  return (
    <li>
      <Link
        href={link}
        className={`${
          path === '/${}' ? 'text-shadow-red-600' : undefined
        } flex items-center px-3 py-2 font-bold hover:bg-gray-700  text-white
        ${isOpen ? 'justify-start gap-2' : 'justify-center'}`}
      >
        <Icon className={`h-4 w-4`} />
        {isOpen ? <span>{title}</span> : ''}
      </Link>
    </li>
  );
}
