import logo from '@/public/logo.png';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// lucide-react icons
import {
  Bell,
  BookOpen,
  Circle,
  Code,
  Columns,
  Handshake,
  LayoutDashboard,
  LogOut,
  Map,
  Package,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { MenuItem } from './MunuItem';

export default function Sidebar({ isOpen }) {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <aside className="h-full flex flex-col">
      {/* Brand Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 px-4 h-[60px] border-b border-gray-700 flex-shrink-0"
      >
        <Image
          src={logo}
          alt="Bakumia Logo"
          width={35}
          height={35}
          className="rounded-full"
        />
        {isOpen && (
          <span className="text-sm font-bold text-white">Bakumia Store</span>
        )}
      </Link>

      {/* Menu */}
      <nav className="mt-4 flex-1 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1 text-sm">
          <MenuItem
            title="Dashboard"
            icon={LayoutDashboard}
            link="/"
            isOpen={isOpen}
          />
          <MenuItem
            title="Sitemap"
            icon={Map}
            link="/sitemap"
            isOpen={isOpen}
          />

          {/* Roles Management */}
          <li>
            <button
              onClick={() => toggleMenu('roles')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <Columns className="h-4 w-4" />
              {isOpen && <span>Roles Management</span>}
            </button>
            {openMenu === 'roles' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="Roles"
                  icon={Circle}
                  link="/roles"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Assign Roles"
                  icon={Circle}
                  link="/assign-roles"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          {/* Users */}
          <li>
            <button
              onClick={() => toggleMenu('users')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <Users className="h-4 w-4" />
              {isOpen && <span>Users</span>}
            </button>
            {openMenu === 'users' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="Users"
                  icon={Circle}
                  link="/users"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          {/* Products */}
          <li>
            <button
              onClick={() => toggleMenu('products')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <Package className="h-4 w-4" />
              {isOpen && <span>Products</span>}
            </button>
            {openMenu === 'products' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="Products"
                  icon={Circle}
                  link="/products"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Products Category"
                  icon={Circle}
                  link="/products-category"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Sub Categories"
                  icon={Circle}
                  link="/subcategories"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Banner Slider"
                  icon={Circle}
                  link="/banner-slider"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Product Promotions"
                  icon={Circle}
                  link="/product-promotions"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          {/* Blogs */}
          <li>
            <button
              onClick={() => toggleMenu('blogs')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <BookOpen className="h-4 w-4" />
              {isOpen && <span>Blogs</span>}
            </button>
            {openMenu === 'blogs' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="All Blogs"
                  icon={Circle}
                  link="/blogs"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Add New Blog"
                  icon={Circle}
                  link="/new-blog"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Blog Categories"
                  icon={Circle}
                  link="/blog-categories"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          {/* Notifications */}
          <li>
            <button
              onClick={() => toggleMenu('notifications')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <Bell className="h-4 w-4" />
              {isOpen && <span>Notifications</span>}
            </button>
            {openMenu === 'notifications' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="Push Notifications"
                  icon={Circle}
                  link="/push-notifications"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          {/* Orders */}
          <li>
            <button
              onClick={() => toggleMenu('orders')}
              className="flex items-center gap-2 px-3 py-2 text-white font-bold w-full hover:bg-gray-700 rounded-md"
            >
              <ShoppingCart className="h-4 w-4" />
              {isOpen && <span>Orders</span>}
            </button>
            {openMenu === 'orders' && isOpen && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="All Orders"
                  icon={Circle}
                  link="/orders"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Cities"
                  icon={Circle}
                  link="/cities"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Shipping Charges"
                  icon={Circle}
                  link="/shipping-charges"
                  isOpen={isOpen}
                />
                <MenuItem
                  title="Reviews"
                  icon={Circle}
                  link="/reviews"
                  isOpen={isOpen}
                />
              </ul>
            )}
          </li>

          <MenuItem
            title="Promo Codes"
            icon={Code}
            link="/promo-codes"
            isOpen={isOpen}
          />
          <MenuItem
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
            isOpen={isOpen}
          />
          <MenuItem
            title="Logout"
            icon={LogOut}
            link="/logout"
            isOpen={isOpen}
          />

          {isOpen && (
            <h5 className="my-10 text-center text-white font-bold">
              Go to{' '}
              <Link
                href="https://bakumia.pk"
                className="text-purple-500 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bakumia.pk
              </Link>
            </h5>
          )}
        </ul>
      </nav>
    </aside>
  );
}
