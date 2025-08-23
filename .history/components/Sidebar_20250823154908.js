import logo from '@/public/logo.png';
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
import Image from 'next/image';
import Link from 'next/link';
import { MenuItem } from './MenuItem';

export default function Sidebar({ sidebarOpen }) {
  return (
    <aside className="h-full flex flex-col">
      {/* Brand Logo */}
      <Link
        href="/"
        className="flex items-center gap-3 px-4 h-[60px] border-b border-gray-700 flex-shrink-0"
      >
        <Image
          src={logo}
          alt="Bakumia Logo"
          width={35}
          height={35}
          className="rounded-full"
        />
        {/* ✅ hide text on collapse */}
        <span
          className={`text-sm font-bold text-white whitespace-nowrap transition-all duration-300
          ${sidebarOpen ? 'opacity-100 ml-1' : 'opacity-0 hidden'}`}
        >
          Bakumia Store
        </span>
      </Link>

      {/* Menu */}
      <nav className="mt-4 flex-1 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1 text-sm">
          <MenuItem
            title="Dashboard"
            icon={LayoutDashboard}
            link="/"
            sidebarOpen={sidebarOpen}
          />
          <MenuItem
            title="Sitemap"
            icon={Map}
            link="/sitemap"
            sidebarOpen={sidebarOpen}
          />

          {/* Roles Management */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <Columns className="h-4 w-4" />
              {sidebarOpen && <span>Roles Management</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Roles"
                icon={Circle}
                link="/roles"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Assign Roles"
                icon={Circle}
                link="/assign-roles"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          {/* Users */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <Users className="h-4 w-4" />
              {sidebarOpen && <span>Users</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Users"
                icon={Circle}
                link="/users"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          {/* Products */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <Package className="h-4 w-4" />
              {sidebarOpen && <span>Products</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Products"
                icon={Circle}
                link="/products"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Products Category"
                icon={Circle}
                link="/products-category"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Sub Categories"
                icon={Circle}
                link="/subcategories"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Banner Slider"
                icon={Circle}
                link="/banner-slider"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Product Promotions"
                icon={Circle}
                link="/product-promotions"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          {/* Blogs */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <BookOpen className="h-4 w-4" />
              {sidebarOpen && <span>Blogs</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="All Blogs"
                icon={Circle}
                link="/blogs"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Add New Blog"
                icon={Circle}
                link="/new-blog"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Blog Categories"
                icon={Circle}
                link="/blog-categories"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          {/* Notifications */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <Bell className="h-4 w-4" />
              {sidebarOpen && <span>Notifications</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="Push Notifications"
                icon={Circle}
                link="/push-notifications"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          {/* Orders */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <ShoppingCart className="h-4 w-4" />
              {sidebarOpen && <span>Orders</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                title="All Orders"
                icon={Circle}
                link="/orders"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Cities"
                icon={Circle}
                link="/cities"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Shipping Charges"
                icon={Circle}
                link="/shipping-charges"
                sidebarOpen={sidebarOpen}
              />
              <MenuItem
                title="Reviews"
                icon={Circle}
                link="/reviews"
                sidebarOpen={sidebarOpen}
              />
            </ul>
          </li>

          <MenuItem
            title="Promo Codes"
            icon={Code}
            link="/promo-codes"
            sidebarOpen={sidebarOpen}
          />
          <MenuItem
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
            sidebarOpen={sidebarOpen}
          />
          <MenuItem
            title="Logout"
            icon={LogOut}
            link="/logout"
            sidebarOpen={sidebarOpen}
          />

          {/* Footer link */}
          {sidebarOpen && (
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
