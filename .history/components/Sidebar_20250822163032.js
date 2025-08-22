'use client'; // agar tum app router use kar rahe ho

import logo from '@/public/logo.png'; // apna logo yahan import karo
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBell,
  FaBook,
  FaCode,
  FaColumns,
  FaHandshake,
  FaLockOpen,
  FaShoppingCart,
  FaTachometerAlt,
  FaTh,
  FaUsers,
} from 'react-icons/fa';

import { FaCircle } from 'react-icons/fa6';

function MenuItem({ title, icon: Icon, link }) {
  return (
    <li>
      <Link
        href={link}
        className="flex items-center gap-2 rounded-md px-3 py-2 text-gray-200 hover:bg-gray-700"
      >
        <Icon className="text-sm" />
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
          <MenuItem title="Dashboard" icon={FaTachometerAlt} link="/" />
          <MenuItem title="Sitemap" icon={FaTachometerAlt} link="/sitemap" />

          {/* Roles Management */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaColumns />
              <span>Roles Management</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="Roles" icon={FaCircle} link="/roles" />
              <MenuItem
                title="Assign Roles"
                icon={FaCircle}
                link="/assign-roles"
              />
            </ul>
          </li>

          {/* Users */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaUsers />
              <span>Users</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="Users" icon={FaCircle} link="/users" />
            </ul>
          </li>

          {/* Products */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaTh />
              <span>Products</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="Products" icon={FaCircle} link="/products" />
              <MenuItem
                title="Products Category"
                icon={FaCircle}
                link="/products-category"
              />
              <MenuItem
                title="Sub Categories"
                icon={FaCircle}
                link="/subcategories"
              />
              <MenuItem
                title="Banner Slider"
                icon={FaCircle}
                link="/banner-slider"
              />
              <MenuItem
                title="Product Promotions"
                icon={FaCircle}
                link="/product-promotions"
              />
            </ul>
          </li>

          {/* Blogs */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaBook />
              <span>Blogs</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="All Blogs" icon={FaCircle} link="/blogs" />
              <MenuItem title="Add New Blog" icon={FaCircle} link="/new-blog" />
              <MenuItem
                title="Blog Categories"
                icon={FaCircle}
                link="/blog-categories"
              />
            </ul>
          </li>

          {/* Notifications */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaBell />
              <span>Notifications</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Push Notifications"
                icon={FaCircle}
                link="/push-notifications"
              />
            </ul>
          </li>

          {/* Orders */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-gray-300">
              <FaShoppingCart />
              <span>Orders</span>
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem title="All Orders" icon={FaCircle} link="/orders" />
              <MenuItem title="Cities" icon={FaCircle} link="/cities" />
              <MenuItem
                title="Shipping Charges"
                icon={FaCircle}
                link="/shipping-charges"
              />
              <MenuItem title="Reviews" icon={FaCircle} link="/reviews" />
            </ul>
          </li>

          <MenuItem title="Promo Codes" icon={FaCode} link="/promo-codes" />
          <MenuItem
            title="Referral Users"
            icon={FaHandshake}
            link="/referral-users"
          />
          <MenuItem title="Logout" icon={FaLockOpen} link="/logout" />
        </ul>
      </nav>
    </aside>
  );
}
