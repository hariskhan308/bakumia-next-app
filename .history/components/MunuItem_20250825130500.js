import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, isOpen }) {
  return (
    <li>
      <Link
        href={link}
        className={`flex items-center px-3 py-2 hover:text-purple-500 font-bold
        ${isOpen ? 'justify-start gap-2' : 'ms-3'}`}
      >
        <Icon className={`h-4 w-4`} />
        {isOpen ? <span>{title}</span> : ''}
      </Link>
    </li>
  );
}
