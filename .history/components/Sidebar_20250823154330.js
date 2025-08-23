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
  Map,
  Package,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { MenuItem } from './MunuItem';

export default function Sidebar({ sidebarOpen }) {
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
        {/* 👇 Hide text when sidebar closed */}
        {sidebarOpen && (
          <span className="text-sm font-bold text-white whitespace-nowrap">
            Bakumia Store
          </span>
        )}
      </Link>

      {/* Menu */}
      <nav className="mt-4 flex-1 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1 text-sm">
          <MenuItem
            sidebarOpen={sidebarOpen}
            title="Dashboard"
            icon={LayoutDashboard}
            link="/"
          />
          <MenuItem
            sidebarOpen={sidebarOpen}
            title="Sitemap"
            icon={Map}
            link="/sitemap"
          />
          {/* Roles Management */}
          <li>
            <div className="flex items-center gap-2 px-3 py-2 text-white font-bold">
              <Columns className="h-4 w-4" />
              {sidebarOpen && <span>Roles Management</span>}
            </div>
            <ul className="ml-6 space-y-1">
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Roles"
                icon={Circle}
                link="/roles"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Assign Roles"
                icon={Circle}
                link="/assign-roles"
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
                sidebarOpen={sidebarOpen}
                title="Users"
                icon={Circle}
                link="/users"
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
                sidebarOpen={sidebarOpen}
                title="Products"
                icon={Circle}
                link="/products"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Products Category"
                icon={Circle}
                link="/products-category"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Sub Categories"
                icon={Circle}
                link="/subcategories"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Banner Slider"
                icon={Circle}
                link="/banner-slider"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Product Promotions"
                icon={Circle}
                link="/product-promotions"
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
                sidebarOpen={sidebarOpen}
                title="All Blogs"
                icon={Circle}
                link="/blogs"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Add New Blog"
                icon={Circle}
                link="/new-blog"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Blog Categories"
                icon={Circle}
                link="/blog-categories"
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
                sidebarOpen={sidebarOpen}
                title="Push Notifications"
                icon={Circle}
                link="/push-notifications"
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
                sidebarOpen={sidebarOpen}
                title="All Orders"
                icon={Circle}
                link="/orders"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Cities"
                icon={Circle}
                link="/cities"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Shipping Charges"
                icon={Circle}
                link="/shipping-charges"
              />
              <MenuItem
                sidebarOpen={sidebarOpen}
                title="Reviews"
                icon={Circle}
                link="/reviews"
              />
            </ul>
          </li>
          <MenuItem
            sidebarOpen={sidebarOpen}
            title="Promo Codes"
            icon={Code}
            link="/promo-codes"
          />
          <MenuItem
            sidebarOpen={sidebarOpen}
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
          />
          <MenuItem
            sidebarOpen={sidebarOpen}
            title="Logout"
            icon={LogOut}
            link="/logout"
          />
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
