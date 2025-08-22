import { Expand, Menu } from 'lucide-react';
import Link from 'next/link';

function Header() {
  return (
    <nav className="flex items-center justify-between bg-white border-b px-4 h-16 shadow-sm">
      {/* Left navbar links */}
      <ul className="flex items-center space-x-4">
        <li>
          <button
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </li>
        <li className="hidden sm:block">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Home
          </Link>
        </li>
      </ul>

      {/* Right navbar links */}
      <ul className="flex items-center space-x-4">
        <li>
          <button
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
            aria-label="Fullscreen"
          >
            <Expand className="w-5 h-5" />
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
