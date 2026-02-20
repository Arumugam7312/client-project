'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, User, Search, Menu, X, Shirt } from 'lucide-react';
import { useState, useRef } from 'react';

interface NavbarProps {
  cartCount?: number;
}

export default function Navbar({ cartCount = 2 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-brand-700">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Shirt size={18} className="text-white" />
            </div>
            <span>CustomTees</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="nav-link">Shop</Link>
            <Link href="/customize" className="nav-link">Customize</Link>
            <Link href="/track-order" className="nav-link">Track Order</Link>
            <Link href="/admin/dashboard" className="nav-link text-xs font-bold text-orange-600 border border-orange-200 px-3 py-1 rounded-full hover:bg-orange-50">Admin</Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Search toggle */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="border border-gray-200 rounded-full px-4 py-1.5 text-sm outline-none focus:border-brand-500 w-48 transition-all"
                  autoFocus
                />
                <button type="submit" className="bg-brand-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold">Go</button>
                <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-gray-700">
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="text-gray-500 hover:text-brand-600 transition-colors"
                aria-label="Search products"
              >
                <Search size={20} />
              </button>
            )}

            {/* Cart */}
            <Link href="/checkout" className="relative" aria-label={`Cart with ${cartCount} items`}>
              <ShoppingCart size={20} className="text-gray-600 hover:text-brand-600 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <Link href="#" className="hidden md:block" aria-label="My account">
              <User size={20} className="text-gray-600 hover:text-brand-600 transition-colors" />
            </Link>

            {/* CTA */}
            <Link href="/shop" className="hidden md:flex btn-primary py-2 px-5 text-sm">
              Get Started
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          <Link href="/shop" className="block nav-link py-2 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link href="/customize" className="block nav-link py-2 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Customize</Link>
          <Link href="/track-order" className="block nav-link py-2 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Track Order</Link>
          <Link href="/search" className="block nav-link py-2 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Search</Link>
          <Link href="/admin/dashboard" className="block text-sm font-bold text-orange-600 py-2 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Admin Panel</Link>
          <Link href="/shop" className="btn-primary mt-2 w-full justify-center" onClick={() => setMobileOpen(false)}>Get Started</Link>
        </div>
      )}

      {/* Search overlay for mobile */}
      {searchOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-brand-500"
              autoFocus
            />
            <button type="submit" className="bg-brand-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">Search</button>
          </form>
        </div>
      )}
    </header>
  );
}
