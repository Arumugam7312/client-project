import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { trackedOrders } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Track Your Order – CustomTees India',
  description: 'Track your CustomTees order in real-time. Enter your Order ID or phone number to see live shipping updates.',
  alternates: { canonical: 'https://customtees.in/track-order' },
};

const statusIcons: Record<string, typeof Package> = {
  pending: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle,
};

const statusSteps = ['Order Placed', 'Payment Verified', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function TrackOrderPage({
  searchParams,
}: {
  searchParams: { id?: string };
}) {
  const searchId = searchParams.id || '';
  const found = trackedOrders.find(
    (o) => o.orderId.toLowerCase() === searchId.toLowerCase() || searchId === ''
  );
  const displayOrder = searchId ? found : trackedOrders[0];

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Track Your Order</h1>
          <p className="text-gray-500">Enter your Order ID to get real-time shipping updates</p>
        </div>

        {/* Search Box */}
        <form method="GET" className="max-w-xl mx-auto mb-12">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                name="id"
                type="text"
                defaultValue={searchId}
                placeholder="Enter Order ID (e.g. TS-82931)"
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl text-sm outline-none focus:ring-0 focus:border-brand-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-brand-700 transition-colors whitespace-nowrap"
            >
              Track Order
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-3">
            Try: <button type="submit" name="id" value="TS-82931" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">TS-82931</button>
            {' '}or{' '}
            <button type="submit" name="id" value="TS-82929" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">TS-82929</button>
          </p>
        </form>

        {displayOrder ? (
          <div className="space-y-6">
            {/* Order Card */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Status Banner */}
              <div className={`px-6 py-4 flex items-center justify-between ${
                displayOrder.status === 'delivered' ? 'bg-green-50' :
                displayOrder.status === 'shipped' ? 'bg-indigo-50' :
                'bg-blue-50'
              }`}>
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = statusIcons[displayOrder.status];
                    return <Icon size={22} className={
                      displayOrder.status === 'delivered' ? 'text-green-600' :
                      displayOrder.status === 'shipped' ? 'text-indigo-600' : 'text-blue-600'
                    } />;
                  })()}
                  <div>
                    <p className="font-bold text-gray-900">Order #{displayOrder.orderId}</p>
                    <p className="text-sm text-gray-500">Estimated Delivery: <strong className="text-brand-700">{displayOrder.estimatedDelivery}</strong></p>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-gray-500 mb-0.5">Courier</p>
                  <p className="font-semibold text-gray-900">{displayOrder.courier}</p>
                  <p className="text-xs text-gray-400">Tracking: {displayOrder.trackingId}</p>
                </div>
              </div>

              <div className="p-6">
                {/* Product */}
                <div className="flex items-start gap-4 mb-8 pb-6 border-b border-gray-50">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                    <Image src={displayOrder.image} alt={displayOrder.product} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-bold text-gray-900">{displayOrder.product}</h2>
                    <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                      <MapPin size={13} />
                      <span>Delivering to: {displayOrder.address}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5 text-sm text-gray-500">
                      <Phone size={13} />
                      <span>Contact: {displayOrder.customer}</span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-0">
                  {displayOrder.events.map((event, idx) => (
                    <div key={idx} className="flex gap-4">
                      {/* Timeline line */}
                      <div className="flex flex-col items-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2 z-10 ${
                          event.done ? 'bg-brand-600 border-brand-600' : 'bg-white border-gray-200'
                        }`}>
                          {event.done ? (
                            <CheckCircle size={17} className="text-white" />
                          ) : (
                            <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          )}
                        </div>
                        {idx < displayOrder.events.length - 1 && (
                          <div className={`w-0.5 h-10 ${event.done ? 'bg-brand-300' : 'bg-gray-100'}`} />
                        )}
                      </div>
                      {/* Content */}
                      <div className="pb-8 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className={`font-semibold text-sm ${event.done ? 'text-gray-900' : 'text-gray-400'}`}>{event.status}</p>
                            <p className={`text-xs mt-0.5 ${event.done ? 'text-gray-500' : 'text-gray-300'}`}>{event.description}</p>
                            <p className={`text-xs mt-0.5 flex items-center gap-1 ${event.done ? 'text-brand-600' : 'text-gray-300'}`}>
                              <MapPin size={10} /> {event.location}
                            </p>
                          </div>
                          <span className={`text-xs font-medium ${event.done ? 'text-gray-500' : 'text-gray-300'}`}>{event.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Other orders to try */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4">Other Orders to Track</h3>
              <div className="space-y-3">
                {trackedOrders.filter(o => o.orderId !== displayOrder.orderId).map(order => (
                  <Link
                    key={order.orderId}
                    href={`/track-order?id=${order.orderId}`}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                        <Image src={order.image} alt={order.product} fill className="object-cover" sizes="40px" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{order.orderId}</p>
                        <p className="text-xs text-gray-500">{order.product.split('–')[0].trim()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        order.status === 'shipped' ? 'bg-indigo-100 text-indigo-700' :
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <ChevronRight size={15} className="text-gray-400" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={28} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Order Not Found</h3>
            <p className="text-gray-500 mb-6">We couldn&apos;t find an order with ID <strong>&quot;{searchId}&quot;</strong>. Please check and try again.</p>
            <Link href="/track-order" className="btn-primary">Try Again</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
