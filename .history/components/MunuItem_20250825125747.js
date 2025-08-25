import Link from 'next/link';

export function MenuItem({ title, icon: Icon, link, isOpen }) {
  return (
    <li>
      <Link
        href={link}
        className="flex w-full items-center gap-2 px-3 py-2 text-white hover:bg-gray-700"
      >
        <Icon
          className={`h-4 w-4 ${
            isOpen
              ? 'justify-start text-green-700'
              : 'justify-center text-red-700'
          }`}
        />

        {isOpen ? (
          <span
            className={`${
              isOpen
                ? 'justify-start text-green-700'
                : 'justify-center text-red-700'
            }}`}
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
