import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Copy, Check, Shield, Truck, Headphones, Info } from 'lucide-react';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Complete Payment – CustomTees',
  description: 'Complete your UPI payment to confirm your CustomTees order.',
  robots: { index: false, follow: false },
};

const product = products[0];

export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Minimal Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-black text-lg tracking-wider text-gray-900">THREADCRAFTERS</Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm text-gray-600 hover:text-gray-900">Shop</Link>
            <Link href="/shop" className="text-sm text-gray-600 hover:text-gray-900">Design Studio</Link>
            <Link href="/admin/dashboard" className="text-sm text-gray-600 hover:text-gray-900">Track Order</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/checkout" className="text-gray-600 hover:text-gray-900">
              🛒
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">Checkout Flow</span>
            <span className="text-xs text-gray-500 font-medium">Step 3 of 3: Payment</span>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full">
            <div className="h-full bg-brand-600 rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Payment */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Complete Your Payment</h1>
            <p className="text-sm text-gray-500 mb-6">Follow instructions below to pay via UPI</p>

            {/* Amount */}
            <div className="bg-gray-50 rounded-2xl p-5 text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Amount to Be Paid</p>
              <p className="text-4xl font-extrabold text-brand-700">₹799.00</p>
            </div>

            {/* Tabs */}
            <div className="flex rounded-xl border border-gray-200 overflow-hidden mb-6">
              <button className="flex-1 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors">Scan QR Code</button>
              <button className="flex-1 py-2.5 text-sm font-semibold bg-brand-600 text-white">UPI ID / VPA</button>
            </div>

            {/* QR Code area */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-40 h-40 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl overflow-hidden flex items-center justify-center mb-3 shadow-lg">
                <div className="text-white text-center p-4">
                  <div className="grid grid-cols-5 gap-0.5">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-sm"
                        style={{ backgroundColor: Math.random() > 0.4 ? 'white' : 'transparent' }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-700">Scan using any UPI App</p>
              <div className="flex gap-2 mt-2">
                {['GPay', 'PhPe', 'Ptm', '+'].map(app => (
                  <div key={app} className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold text-gray-500">
                    {app}
                  </div>
                ))}
              </div>
            </div>

            {/* UPI ID */}
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Merchant UPI ID</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono text-gray-700">
                  threadcrafters.store@okhdfcbank
                </div>
                <button className="w-11 h-11 bg-brand-50 border border-brand-200 rounded-xl flex items-center justify-center hover:bg-brand-100 transition-colors">
                  <Copy size={16} className="text-brand-600" />
                </button>
              </div>
            </div>

            {/* Manual verification note */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2 mb-5">
              <Info size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                <strong>Manual Verification:</strong> Once paid, click the button below. Your order will be processed within 24 hours after we verify the transaction.
              </p>
            </div>

            <Link
              href="/order-success"
              className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-2xl font-bold text-base hover:bg-green-600 transition-colors"
            >
              <Check size={18} />
              I Have Paid – Confirm Order
            </Link>
          </div>

          {/* Right: Order Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">🛍 Order Summary</h2>

              <div className="flex items-start gap-3 mb-5">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="56px" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-gray-900">Vintage Oversized Graphic Tee</h3>
                  <p className="text-xs text-gray-500">Size: XL | Color: Charcoal Black</p>
                  <p className="font-bold text-brand-700 mt-1">₹799.00</p>
                </div>
              </div>

              <div className="space-y-2 text-sm border-t border-gray-50 pt-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>₹799.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-gray-900 border-t border-gray-100 pt-3">
                <span>Total Amount</span>
                <span className="text-brand-700 text-lg">₹799.00</span>
              </div>
            </div>

            {/* Trust */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-3">
              {[
                { icon: Shield, text: '100% Secure Transaction' },
                { icon: Truck, text: 'Free Delivery Pan-India' },
                { icon: Headphones, text: '24/7 Priority Support' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center">
                    <Icon size={16} className="text-brand-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{text}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500">Need help with your payment?</p>
              <a href="#" className="text-sm text-brand-600 font-semibold hover:underline">Contact Support Team</a>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-xs text-gray-400">
        © 2024 ThreadCrafters Studio. Manual fulfillment via UPI verification only.
      </footer>
    </div>
  );
}
