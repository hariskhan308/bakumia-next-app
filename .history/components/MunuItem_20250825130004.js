import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, isOpen }) {
  return (
    <li>
      <Link
        href={link}
        className={`${
          isOpen ? 'justify-start gap-2' : 'justify-center'
        } flex items-center gap-2 px-3 py-2 text-white hover:bg-gray-700`}
      >
        <Icon className={`h-4 w-4`} />
        {isOpen ? <span>{title}</span> : ''}
      </Link>
    </li>
  );
}
