import logo from '@/public/logo.png';
import Image from 'next/image';
import Link from 'next/link';

function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 bottom-0 w-64 bg-gray-900 text-white shadow-lg z-40">
      {/* Brand */}
      <div className="flex items-center px-4 h-16 border-b border-gray-700">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src={logo}
            alt="Bakumia-Logo"
            className="w-10 h-10 rounded-full opacity-80"
            priority
          />
          <span className="font-light text-lg">Bakumia Store</span>
        </Link>
      </div>

      {/* Sidebar Menu */}
      <nav className="px-2 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {/* Dashboard */}
          <li>
            <Link
              href="/"
              className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <i className="fas fa-tachometer-alt w-5"></i>
              <span className="ml-2">Dashboard</span>
            </Link>
          </li>

          {/* Sitemap */}
          <li>
            <Link
              href="/sitemap"
              className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <i className="fas fa-sitemap w-5"></i>
              <span className="ml-2">Sitemap</span>
            </Link>
          </li>

          {/* Roles Management (Dropdown) */}
          <li>
            <details className="group">
              <summary className="flex items-center px-3 py-2 rounded-md cursor-pointer hover:bg-gray-800">
                <i className="fas fa-columns w-5"></i>
                <span className="ml-2">Roles Management</span>
                <i className="fas fa-angle-left ml-auto transition-transform group-open:rotate-[-90deg]"></i>
              </summary>
              <ul className="ml-6 mt-1 space-y-1">
                <li>
                  <Link
                    href="/roles"
                    className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
                  >
                    <i className="far fa-circle w-5"></i>
                    <span className="ml-2">Roles</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/assign-roles"
                    className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
                  >
                    <i className="far fa-circle w-5"></i>
                    <span className="ml-2">Assign Roles</span>
                  </Link>
                </li>
              </ul>
            </details>
          </li>

          {/* Users (Dropdown Example) */}
          <li>
            <details className="group">
              <summary className="flex items-center px-3 py-2 rounded-md cursor-pointer hover:bg-gray-800">
                <i className="fas fa-users w-5"></i>
                <span className="ml-2">Users</span>
                <i className="fas fa-angle-left ml-auto transition-transform group-open:rotate-[-90deg]"></i>
              </summary>
              <ul className="ml-6 mt-1 space-y-1">
                <li>
                  <Link
                    href="/users"
                    className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
                  >
                    <i className="far fa-circle w-5"></i>
                    <span className="ml-2">Users</span>
                  </Link>
                </li>
              </ul>
            </details>
          </li>

          {/* Example Direct Link */}
          <li>
            <Link
              href="/promo-codes"
              className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <i className="fas fa-code w-5"></i>
              <span className="ml-2">Promo Codes</span>
            </Link>
          </li>

          <li>
            <Link
              href="/logout"
              className="flex items-center px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <i className="fas fa-lock-open w-5"></i>
              <span className="ml-2">Logout</span>
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
