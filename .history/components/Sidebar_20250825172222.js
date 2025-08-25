import logo from '@/public/logo.png'; // apna logo yahan import karo
import Image from 'next/image';
import Link from 'next/link';

// lucide-react icons import
import {
  BookOpen,
  ChevronDown,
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
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { MenuItem } from './MunuItem';

export default function Sidebar({ isOpen }) {
  const [openMenu, setOpenMenu] = useState(null);
  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const path = usePathname();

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
        {isOpen ? (
          <span className="text-sm font-bold text-white">Bakumia Store</span>
        ) : (
          ''
        )}
      </Link>

      {/* Menu */}
      <nav className="mt-4 flex-1 overflow-y-auto sidebar-scroll ">
        <ul className="space-y-1 text-sm">
          <MenuItem
            isOpen={isOpen}
            title="Dashboard"
            icon={LayoutDashboard}
            link="/"
            pathname={path === '/'}
          />
          <MenuItem
            isOpen={isOpen}
            title="Sitemap"
            icon={Map}
            link="/sitemap"
            pathname={path === '/sitemap'}
          />
          <MenuItem
            pathname={path === '/users'}
            isOpen={isOpen}
            title="Users"
            icon={Users}
            link="/users"
          />

          {/* Roles Management */}
          <li>
            <button
              onClick={() => toggleMenu('roles')}
              className={`${
                path === '/roles' || path === '/assign-roles'
                  ? 'text-purple-500'
                  : 'text-white'
              } flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2  hover:bg-gray-700 font-bold`}
            >
              <div className="flex items-center gap-2">
                <Columns className="h-4 w-4" />
                {isOpen ? <span>Roles Management</span> : ''}
              </div>

              <ChevronDown
                className={`h-4 w-4 transform transition-transform duration-300 ${
                  openMenu === 'roles' ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </button>

            {openMenu === 'roles' && (
              <ul
                className={`ml-6 space-y-1 mt-1 origin-top transform transition-all duration-300 ${
                  openMenu === 'roles'
                    ? 'scale-x-100 opacity-100'
                    : 'scale-x-0 opacity-0'
                }`}
              >
                <MenuItem
                  isOpen={isOpen}
                  title="Roles"
                  icon={Circle}
                  link="/roles"
                  pathname={path === '/roles'}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Assign Roles"
                  icon={Circle}
                  link="/assign-roles"
                  pathname={path === '/assign-roles'}
                />
              </ul>
            )}
          </li>

          {/* Products */}
          <li>
            <button
              onClick={() => toggleMenu('Products')}
              className={`${
                path === '/products' ||
                path.endsWith('/products-category') ||
                path.endsWith('/subcategories') ||
                path.endsWith('/banner-slider') ||
                path.endsWith('/product-promotions')
                  ? 'text-purple-500'
                  : 'text-white'
              } flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2  hover:bg-gray-700 font-bold`}
            >
              <div className={`flex items-center gap-2 `}>
                <Package className={` h-4 w-4`} />
                {isOpen ? <span>Products</span> : ''}
              </div>
              <ChevronDown
                className={`h-4 w-4 transform transition-transform duration-300 ${
                  openMenu === 'Products' ? 'rotate-0 ' : '-rotate-90 '
                }`}
              />
            </button>
            {openMenu === 'Products' && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  isOpen={isOpen}
                  title="Products"
                  icon={Circle}
                  link="/products"
                  pathname={path === '/products'}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Products Category"
                  icon={Circle}
                  link="/products/products-category"
                  pathname={path.endsWith('/products-category')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Sub Categories"
                  icon={Circle}
                  link="/products/subcategories"
                  pathname={path.endsWith('/subcategories')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Banner Slider"
                  icon={Circle}
                  link="/products/banner-slider"
                  pathname={path.endsWith('/banner-slider')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Product Promotions"
                  icon={Circle}
                  link="/products/product-promotions"
                  pathname={path.endsWith('/product-promotions')}
                />
              </ul>
            )}
          </li>

          {/* Blogs */}
          <li>
            <button
              onClick={() => toggleMenu('Blogs')}
              className={`${
                path === '/blogs' ||
                path.endsWith('/new-blog') ||
                path.endsWith('/blog-categories')
                  ? 'text-purple-500'
                  : 'text-white'
              } flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2  hover:bg-gray-700 font-bold`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {isOpen ? <span>Blogs</span> : ''}
              </div>

              <ChevronDown
                className={`h-4 w-4 transform transition-transform duration-300 ${
                  openMenu === 'Blogs' ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </button>
            {openMenu === 'Blogs' && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  isOpen={isOpen}
                  title="All Blogs"
                  icon={Circle}
                  link="/blogs"
                  pathname={path === '/blogs'}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Add New Blog"
                  icon={Circle}
                  link="/blogs/new-blog"
                  pathname={path.endsWith('/new-blog')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Blog Categories"
                  icon={Circle}
                  link="/blogs/blog-categories"
                  pathname={path.endsWith('/blog-categories')}
                />
              </ul>
            )}
          </li>

          {/* Orders */}
          <li>
            <button
              onClick={() => toggleMenu('Orders')}
              className={`${
                path === '/orders' ||
                path.endsWith('/cities') ||
                path.endsWith('/shipping-charges') ||
                path.endsWith('/reviews')
                  ? 'text-purple-500'
                  : 'text-white'
              } flex items-center justify-between w-full cursor-pointer gap-2 px-3 py-2  hover:bg-gray-700 font-bold`}
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                {isOpen ? <span>Orders</span> : ''}
              </div>
              <ChevronDown
                className={`h-4 w-4 transform transition-transform duration-300 ${
                  openMenu === 'Orders' ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </button>
            {openMenu === 'Orders' && (
              <ul className="ml-6 space-y-1">
                <MenuItem
                  isOpen={isOpen}
                  title="All Orders"
                  icon={Circle}
                  link="/orders"
                  pathname={path === '/orders'}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Cities"
                  icon={Circle}
                  link="/orders/cities"
                  pathname={path.endsWith('/cities')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Shipping Charges"
                  icon={Circle}
                  link="/orders/shipping-charges"
                  pathname={path.endsWith('/shipping-charges')}
                />
                <MenuItem
                  isOpen={isOpen}
                  title="Reviews"
                  icon={Circle}
                  link="/orders/reviews"
                  pathname={path.endsWith('/reviews')}
                />
              </ul>
            )}
          </li>

          <MenuItem
            isOpen={isOpen}
            title="Notifications"
            icon={Code}
            link="/notifications"
            pathname={path === '/notifications'}
          />
          <MenuItem
            isOpen={isOpen}
            title="Promo Codes"
            icon={Code}
            link="/promo-codes"
            pathname={path === '/promo-codes'}
          />
          <MenuItem
            isOpen={isOpen}
            title="Referral Users"
            icon={Handshake}
            link="/referral-users"
            pathname={path === '/referral-users'}
          />
          <MenuItem
            isOpen={isOpen}
            title="Logout"
            icon={LogOut}
            link="/logout"
            pathname={path === '/logout'}
          />
          <h5
            className={`${
              isOpen ? 'block' : 'hidden'
            } my-10 text-center text-white font-bold`}
          >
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
