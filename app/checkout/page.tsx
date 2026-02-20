import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Info, HelpCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Checkout – CustomTees',
  description: 'Complete your order. Review items, fill in shipping details, and confirm your order.',
  robots: { index: false, follow: false }, // Checkout pages shouldn't be indexed
};

const cartItems = [
  { product: products[1], quantity: 1, size: 'XL', color: 'Pitch Black', price: 29 },
  { product: products[3], quantity: 2, size: 'L', color: 'Retro Blue', price: 35 },
];

const subtotal = 99;
const tax = 4.95;
const total = 103.95;

const states = ['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Gujarat', 'Rajasthan', 'West Bengal', 'Uttar Pradesh'];

export default function CheckoutPage() {
  return (
    <>
      <Navbar cartCount={3} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-900 font-medium">Checkout</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Review Items */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-xl text-gray-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                  Review Your Items
                </h2>
                <span className="text-sm text-gray-500">2 Items in Cart</span>
              </div>

              <div className="space-y-5">
                {cartItems.map((item, idx) => (
                  <article key={idx} className="flex items-start gap-4 pb-5 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{item.product.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">SIZE: {item.size} | COLOR: {item.color.toUpperCase()}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1">
                          <button className="text-gray-500 hover:text-gray-900 font-medium">-</button>
                          <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                          <button className="text-gray-500 hover:text-gray-900 font-medium">+</button>
                        </div>
                        <button className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1">
                          🗑 Remove
                        </button>
                      </div>
                    </div>
                    <p className="font-bold text-brand-700 text-base">${item.price}.00</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Step 2: Shipping Info */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-xl text-gray-900 flex items-center gap-3 mb-6">
                <span className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Shipping Information
              </h2>

              <form className="space-y-5" aria-label="Shipping information form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="John Doe"
                      className="input-field"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-1.5">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="input-field"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-gray-700 mb-1.5">Phone Number (for Order Confirmation)</label>
                  <div className="flex">
                    <span className="border border-r-0 border-gray-200 rounded-l-xl px-3 py-3 text-sm text-gray-500 bg-gray-50">+91</span>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      className="input-field rounded-l-none border-l-0"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-xs font-semibold text-gray-700 mb-1.5">Full Delivery Address</label>
                  <textarea
                    id="address"
                    rows={3}
                    placeholder="Apartment, Street, Area..."
                    className="input-field resize-none"
                    autoComplete="street-address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="state" className="block text-xs font-semibold text-gray-700 mb-1.5">State</label>
                    <select id="state" className="input-field" autoComplete="address-level1">
                      <option value="">Select State</option>
                      {states.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-gray-700 mb-1.5">District / City</label>
                    <select id="city" className="input-field" autoComplete="address-level2">
                      <option value="">Select District</option>
                    </select>
                  </div>
                </div>
              </form>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm sticky top-24">
              <h2 className="font-bold text-lg text-gray-900 mb-5">Order Summary</h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal (3 items)</span>
                  <span className="font-medium">${subtotal}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax (Estimated)</span>
                  <span className="font-medium">${tax}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-5">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Total Amount</span>
                  <span className="font-extrabold text-brand-700 text-xl">${total}</span>
                </div>
              </div>

              {/* Manual UPI note */}
              <div className="bg-brand-50 border border-brand-100 rounded-xl p-3 mb-5 flex gap-2">
                <Info size={16} className="text-brand-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-brand-700 mb-0.5">Manual UPI Fulfillment</p>
                  <p className="text-xs text-brand-600">Orders are manually processed. After clicking confirm, our representative will contact you for the UPI payment screenshot.</p>
                </div>
              </div>

              <Link
                href="/payment"
                className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-4 rounded-xl font-bold text-base hover:bg-brand-700 transition-colors"
              >
                ORDER CONFIRM <ArrowRight size={18} />
              </Link>
              <p className="text-center text-xs text-gray-400 mt-3">SECURE CHECKOUT WITH CUSTOMTEES</p>

              {/* Promo code */}
              <div className="mt-5 flex gap-2">
                <input type="text" placeholder="Promo Code" className="input-field text-sm py-2.5 flex-1" />
                <button className="border border-gray-200 px-4 rounded-xl text-sm font-medium text-gray-700 hover:border-brand-400 transition-colors whitespace-nowrap">
                  APPLY
                </button>
              </div>

              <div className="flex items-center gap-2 mt-5 text-sm text-gray-500">
                <HelpCircle size={16} className="text-gray-400" />
                <span className="font-medium">Need help?</span>
                <span className="text-xs">Contact us on WhatsApp for quick support</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
