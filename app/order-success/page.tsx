import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Globe, Headphones } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Order Placed Successfully – CustomTees',
  description: 'Your order has been placed successfully. We are verifying your UPI payment.',
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  const product = products[0];

  return (
    <>
      <Navbar cartCount={0} />

      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-8 sm:p-10 text-center">
              {/* Success icon */}
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl">✓</span>
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
                Order Placed Successfully 🎉
              </h1>
              <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
                Thank you for your purchase! We&apos;ve received your UPI payment details and are processing your custom T-shirt.
              </p>
            </div>

            {/* Order details */}
            <div className="border-t border-gray-100 px-8 sm:px-10 py-6">
              <div className="bg-gray-50 rounded-2xl p-5">
                <div className="flex items-start gap-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white flex-shrink-0">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-bold text-gray-900 text-base">Order #TS-82931</h2>
                        <div className="space-y-1 mt-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Payment Method</span>
                            <span className="text-sm font-medium text-gray-900">UPI Manual Transfer</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Delivery Estimate</span>
                            <span className="text-sm font-bold text-brand-600">4-6 Working Days</span>
                          </div>
                        </div>
                      </div>
                      <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                        Pending Verification
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="border-t border-gray-100 px-8 sm:px-10 py-6">
              <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 flex gap-3">
                <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">ℹ</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">What happens next?</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Our team is verifying your payment. Once confirmed, your unique design will move to the printing stage. You&apos;ll receive an email notification with tracking details shortly.
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="px-8 sm:px-10 pb-8 sm:pb-10 flex flex-col sm:flex-row gap-3">
              <Link
                href="/shop"
                className="flex-1 flex items-center justify-center gap-2 bg-brand-600 text-white py-3.5 rounded-2xl font-bold hover:bg-brand-700 transition-colors"
              >
                Continue Shopping <ArrowRight size={16} />
              </Link>
              <Link
                href="/admin/dashboard"
                className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 py-3.5 rounded-2xl font-bold hover:border-brand-300 transition-colors"
              >
                View Order Details
              </Link>
            </div>

            <div className="text-center pb-6">
              <p className="text-sm text-gray-500">
                Need help with your order?{' '}
                <Link href="#" className="text-brand-600 font-semibold hover:underline">Contact Support</Link>
              </p>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6">
            {[
              { icon: Shield, label: 'Secure Checkout' },
              { icon: Globe, label: 'Global Shipping' },
              { icon: Headphones, label: '24/7 Support' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-gray-500">
                <Icon size={14} className="text-gray-400" />
                {label}
              </div>
            ))}
          </div>

          {/* JSON-LD order schema */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Order',
                orderNumber: 'TS-82931',
                orderStatus: 'https://schema.org/OrderProcessing',
                seller: { '@type': 'Organization', name: 'CustomTees' },
              }),
            }}
          />
        </div>
      </main>
    </>
  );
}
