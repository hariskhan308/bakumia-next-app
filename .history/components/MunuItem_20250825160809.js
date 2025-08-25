import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, isOpen, pathname }) {
  return (
    <li>
      <Link
        href={link}
        className={` ${
          pathname ? 'text-purple-500 bg-gray-700' : undefined
        } flex items-center px-3 py-2 font-bold hover:bg-gray-700  text-white
        ${isOpen ? 'justify-start gap-2' : 'justify-center'}`}
      >
        <Icon
          className={`h-4 w-4 ${
            pathname ? 'text-purple-500 bg-gray-700' : undefined
          }`}
        />
        {isOpen ? (
          <span
            className={` ${
              pathname ? 'text-purple-500 bg-gray-700' : undefined
            }`}
          >
            {title}
          </span>
        ) : (
          ''
        )}
      </Link>
    </li>
  );
}
