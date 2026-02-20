import Link from 'next/link';
import { Shirt } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-14 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-brand-700 mb-3">
              <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
                <Shirt size={16} className="text-white" />
              </div>
              <span>CustomTees</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Made with passion in India. We take pride in our manual fulfillment process to deliver happiness to your door.
            </p>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-green-600 transition-colors">
              💬 WhatsApp Support
            </a>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Shop</h4>
            <ul className="space-y-2">
              {[
                { label: 'All Products', href: '/shop' },
                { label: 'Oversized Tees', href: '/shop?category=Oversized' },
                { label: 'Graphic Tees', href: '/shop?category=Graphic+Tees' },
                { label: 'Minimalist', href: '/shop?category=Minimalist' },
                { label: 'Custom Design', href: '/customize' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-500 hover:text-brand-600 text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Support</h4>
            <ul className="space-y-2">
              {[
                { label: 'Track Your Order', href: '/track-order' },
                { label: 'Shipping Policy', href: '#' },
                { label: 'Return Policy', href: '#' },
                { label: 'Manual Fulfilment FAQ', href: '#' },
                { label: 'Contact Support', href: '#' },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-500 hover:text-brand-600 text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Payment Methods</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {['UPI', 'GPay', 'PhonePe', 'Paytm'].map(method => (
                <span key={method} className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-md font-medium">{method}</span>
              ))}
            </div>
            <p className="text-xs text-gray-400 mb-4">Manual verification of payment required for order confirmation.</p>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Search Products', href: '/search' },
                { label: 'Admin Panel', href: '/admin/dashboard' },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-500 hover:text-brand-600 text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2024 CustomTees Inc. All rights reserved. Handcrafted in India 🇮🇳</p>
          <div className="flex items-center gap-6">
            {[
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
              { label: 'Returns', href: '#' },
              { label: 'Contact', href: '#' },
            ].map(item => (
              <Link key={item.label} href={item.href} className="text-xs text-gray-400 hover:text-brand-600 transition-colors">{item.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
