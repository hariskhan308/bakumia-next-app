import { Expand, Menu } from 'lucide-react';
import Link from 'next/link';

function Header() {
  return (
    <nav className="flex items-center justify-between w-full">
      {/* بائیں طرف */}
      <div className="flex items-center space-x-4">
        <button
          className="cursor-pointer focus:outline-none border p-1"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>
        <Link
          href="/"
          className="hidden sm:block text-gray-700 hover:text-blue-600 transition"
        >
          Home
        </Link>
      </div>

      {/* دائیں طرف */}
      <div className="flex items-center space-x-4">
        <button
          className="text-gray-600 hover:text-gray-900 cursor-pointer focus:outline-none"
          aria-label="Fullscreen"
        >
          <Expand className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}

export default Header;
