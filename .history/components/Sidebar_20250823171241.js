import logo from '@/public/logo.png'; // apna logo yahan import karo
import Image from 'next/image';
import Link from 'next/link';

// lucide-react icons import
import {
  Bell,
  BookOpen,
  ChevronDown,
  ChevronRight,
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
import { useState } from 'react';
import { MenuItem } from './MunuItem';

export default function Sidebar() {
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
        <span className="text-sm font-bold text-white">Bakumia Store</span>
      </Link>

      {/* Menu */}
      <nav className="mt-4 flex-1 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1 text-sm">
          <MenuItem title="Dashboard" icon={LayoutDashboard} link="/" />
          <MenuItem title="Sitemap" icon={Map} link="/sitemap" />
          <MenuItem title="Users" icon={Users} link="/users" />

          {/* Roles Management */}
          <li>
            <button
              onClick={() => toggleMenu('roles')}
              className="flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2 text-white hover:bg-gray-700 font-bold"
            >
              <div className="flex items-center gap-2">
                <Columns className="h-4 w-4" />
                <span>Roles Management</span>
              </div>

              {/* Collapse / Expand Icon */}
              {openMenu === 'roles' ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-300" />
              )}
            </button>

            {openMenu === 'roles' && (
              <ul className="ml-6 space-y-1 mt-1">
                <MenuItem title="Roles" icon={Circle} link="/roles" />
                <MenuItem
                  title="Assign Roles"
                  icon={Circle}
                  link="/assign-roles"
                />
              </ul>
            )}
          </li>

          {/* Products */}
          <li>
            <button
              onClick={() => toggleMenu('Products')}
              className="flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2 text-white hover:bg-gray-700 font-bold"
            >
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                <span>Products</span>
              </div>
              {/* Collapse / Expand Icon */}
              {openMenu === 'Products' ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-300" />
              )}
            </button>
            {openMenu === 'Products' && (
              <ul className="ml-6 space-y-1">
                <MenuItem title="Products" icon={Circle} link="/products" />
                <MenuItem
                  title="Products Category"
                  icon={Circle}
                  link="/products-category"
                />
                <MenuItem
                  title="Sub Categories"
                  icon={Circle}
                  link="/subcategories"
                />
                <MenuItem
                  title="Banner Slider"
                  icon={Circle}
                  link="/banner-slider"
                />
                <MenuItem
                  title="Product Promotions"
                  icon={Circle}
                  link="/product-promotions"
                />
              </ul>
            )}
          </li>

          {/* Blogs */}
          <li>
            <button
              onClick={() => toggleMenu('Blogs')}
              className="flex items-center justify-between cursor-pointer w-full gap-2 px-3 py-2 text-white hover:bg-gray-700 font-bold"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                <span>Blogs</span>
              </div>
              {/* Collapse / Expand Icon */}
              {openMenu === 'Blogs' ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-300" />
              )}
            </button>
            {openMenu === 'Blogs' && (
              <ul className="ml-6 space-y-1">
                <MenuItem title="All Blogs" icon={Circle} link="/blogs" />
                <MenuItem title="Add New Blog" icon={Circle} link="/new-blog" />
                <MenuItem
                  title="Blog Categories"
                  icon={Circle}
                  link="/blog-categories"
                />
              </ul>
            )}
          </li>

          {/* Notifications */}
          <li>
            <bottun
              onClick={() => toggleMenu('Notifications')}
              className="flex items-center justify-between cursor-pointer hover:bg-gray-700 w-full gap-2 px-3 py-2 text-white font-bold"
            >
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                <span>Notifications</span>
              </div>
              {/* Collapse / Expand Icon */}
              {openMenu === 'Notifications' ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-300" />
              )}
            </bottun>
            {openMenu === 'Notifications' && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  title="Push Notifications"
                  icon={Circle}
                  link="/push-notifications"
                />
              </ul>
            )}
          </li>

          {/* Orders */}
          <li>
            <bottun
              onClick={() => toggleMenu('Orders')}
              className="flex items-center justify-between cursor-pointer hover:bg-gray-700 w-full gap-2 px-3 py-2 text-white font-bold"
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Orders</span>
              </div>
              {/* Collapse / Expand Icon */}
              {openMenu === 'Orders' ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-300" />
              )}
            </bottun>
            {openMenu === 'Orders' && (
              <ul className="ml-6 space-y-1">
                <MenuItem title="All Orders" icon={Circle} link="/orders" />
                <MenuItem title="Cities" icon={Circle} link="/cities" />
                <MenuItem
                  title="Shipping Charges"
                  icon={Circle}
                  link="/shipping-charges"
                />
                <MenuItem title="Reviews" icon={Circle} link="/reviews" />
              </ul>
            )}
          </li>

          <MenuItem title="Promo Codes" icon={Code} link="/promo-codes" />
          <MenuItem
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
          />
          <MenuItem title="Logout" icon={LogOut} link="/logout" />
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
        </ul>
      </nav>
    </aside>
  );
}
