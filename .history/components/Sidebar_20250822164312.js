'use client'; // agar tum app router use kar rahe ho

import logo from '@/public/logo.png'; // apna logo yahan import karo
import Image from 'next/image';
import Link from 'next/link';

// lucide-react icons import
import {
  Bell,
  BookOpen,
  Circle,
  Code,
  Columns,
  Handshake,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Sitemap,
  Users,
} from 'lucide-react';

export function MenuItem({ title, icon: Icon, link }) {
  return (
    <li>
      <Link
        href={link}
        className="flex items-center gap-2 rounded-md px-3 py-2 text-gray-200 hover:bg-gray-700"
      >
        <Icon className="h-4 w-4" />
        <span>{title}</span>
      </Link>
    </li>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-52 bg-gray-900 text-white">
      {/* Brand Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 px-4 py-4 border-b border-gray-700"
      >
        <Image
          src={logo}
          alt="Bakumia Logo"
          width={35}
          height={35}
          className="rounded-full"
        />
        <span className="text-sm font-light">Bakumia Store</span>
      </Link>

      {/* Menu */}
      <nav className="mt-4">
        <ul className="space-y-1 text-sm">
          <MenuItem title="Dashboard" icon={LayoutDashboard} link="/" />
          <MenuItem title="Sitemap" icon={Sitemap} link="/sitemap" />

          {/* Roles Management */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <Columns className="h-4 w-4" />
              <span>Roles Management</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="Roles" icon={Circle} link="/roles" />
              <MenuItem
                title="Assign Roles"
                icon={Circle}
                link="/assign-roles"
              />
            </ul>
          </li>

          {/* Users */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <Users className="h-4 w-4" />
              <span>Users</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="Users" icon={Circle} link="/users" />
            </ul>
          </li>

          {/* Products */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <Package className="h-4 w-4" />
              <span>Products</span>
            </div>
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
          </li>

          {/* Blogs */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <BookOpen className="h-4 w-4" />
              <span>Blogs</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="All Blogs" icon={Circle} link="/blogs" />
              <MenuItem title="Add New Blog" icon={Circle} link="/new-blog" />
              <MenuItem
                title="Blog Categories"
                icon={Circle}
                link="/blog-categories"
              />
            </ul>
          </li>

          {/* Notifications */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Push Notifications"
                icon={Circle}
                link="/push-notifications"
              />
            </ul>
          </li>

          {/* Orders */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <ShoppingCart className="h-4 w-4" />
              <span>Orders</span>
            </div>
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
          </li>

          <MenuItem title="Promo Codes" icon={Code} link="/promo-codes" />
          <MenuItem
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
          />
          <MenuItem title="Logout" icon={LogOut} link="/logout" />
        </ul>
      </nav>
    </aside>
  );
}
