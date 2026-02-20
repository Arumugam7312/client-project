'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  PlusCircle,
  Archive,
  Users,
  CreditCard,
  Settings,
  Shirt,
  Bell,
  ChevronRight,
  Home,
} from 'lucide-react';
import Image from 'next/image';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
  { icon: ShoppingBag, label: 'Orders', href: '/admin/orders', badge: '8' },
  { icon: PlusCircle, label: 'Add Product', href: '/admin/add-product' },
  { icon: Archive, label: 'Inventory', href: '/admin/inventory' },
  { icon: Users, label: 'Customers', href: '/admin/customers' },
  { icon: CreditCard, label: 'Payments', href: '/admin/payments', badge: '1' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
            <Shirt size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm text-gray-900">T-Store</p>
            <p className="text-xs text-gray-400 uppercase tracking-wider">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Back to store */}
      <div className="px-3 pt-3">
        <Link href="/" className="flex items-center gap-2 text-xs text-gray-400 hover:text-brand-600 transition-colors px-3 py-2 rounded-lg hover:bg-brand-50 mb-1">
          <Home size={13} />
          Back to Store
          <ChevronRight size={11} className="ml-auto" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Main Menu</p>
        {navItems.map(({ icon: Icon, label, href, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={16} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/25 text-white' : 'bg-brand-100 text-brand-700'}`}>
                  {badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Quick Links</p>
          <Link href="/shop" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all">
            <Shirt size={16} />
            View Shop
          </Link>
          <Link href="/track-order" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all">
            <Bell size={16} />
            Track Order
          </Link>
        </div>
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-gray-100 flex items-center gap-3">
        <div className="relative w-9 h-9 rounded-full overflow-hidden bg-orange-200 flex-shrink-0">
          <Image src="https://i.pravatar.cc/40?img=33" alt="Admin user" fill sizes="36px" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-900 truncate">Alex Johnson</p>
          <p className="text-xs text-gray-400 truncate">alex@tstore.com</p>
        </div>
        <Link href="/admin/settings" className="text-gray-400 hover:text-gray-600">
          <Settings size={15} />
        </Link>
      </div>
    </aside>
  );
}
