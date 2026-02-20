import type { Metadata } from 'next';
import Image from 'next/image';
import { Search, Bell, Package, Truck, IndianRupee, Filter, Download } from 'lucide-react';
import { orders } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Order Management',
  robots: { index: false, follow: false },
};

const stats = [
  { label: 'Total Orders', value: '1,284', badge: '+12.5%', badgeColor: 'text-green-600', icon: Package, iconBg: 'bg-blue-50', iconColor: 'text-blue-600' },
  { label: 'Pending Fulfillment', value: '42', badge: 'Manual', badgeColor: 'text-orange-600', icon: Package, iconBg: 'bg-orange-50', iconColor: 'text-orange-600' },
  { label: 'Delivered Orders', value: '1,150', badge: 'Real-time', badgeColor: 'text-green-600', icon: Truck, iconBg: 'bg-green-50', iconColor: 'text-green-600' },
  { label: 'Total Revenue', value: '₹4,82,000', badge: '+18%', badgeColor: 'text-green-300', icon: IndianRupee, iconBg: 'bg-white/20', iconColor: 'text-white', highlight: true },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  pending:    { label: 'Pending',    className: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'Processing', className: 'bg-blue-100 text-blue-800' },
  shipped:    { label: 'Shipped',    className: 'bg-indigo-100 text-indigo-800' },
  delivered:  { label: 'Delivered',  className: 'bg-green-100 text-green-800' },
  cancelled:  { label: 'Cancelled',  className: 'bg-red-100 text-red-800' },
};

const paymentConfig: Record<string, { label: string; className: string }> = {
  verified: { label: '● UPI – Verified', className: 'bg-green-100 text-green-700' },
  awaiting: { label: '● UPI – Awaiting', className: 'bg-orange-100 text-orange-700' },
  failed:   { label: '● Failed',         className: 'bg-red-100 text-red-700' },
};

const fallbackStatus   = { label: 'Unknown', className: 'bg-gray-100 text-gray-600' };
const fallbackPayment  = { label: '● Pending', className: 'bg-gray-100 text-gray-600' };

// Show only first 4 orders on dashboard
const dashboardOrders = orders.slice(0, 4);

export default function AdminDashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome back, Alex!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="search" placeholder="Search orders..." className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 w-64" />
          </div>
          <button className="relative w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Bell size={17} className="text-gray-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-2xl p-5 ${stat.highlight ? 'bg-brand-600 text-white' : 'bg-white border border-gray-100'}`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.iconBg}`}>
                <stat.icon size={18} className={stat.iconColor} />
              </div>
              <span className={`text-xs font-bold ${stat.badgeColor}`}>{stat.badge}</span>
            </div>
            <p className={`text-xs mb-1 ${stat.highlight ? 'text-brand-200' : 'text-gray-500'}`}>{stat.label}</p>
            <p className={`text-2xl font-extrabold ${stat.highlight ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Recent Shipments</h2>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter size={14} /> Filter
            </button>
            <button className="flex items-center gap-2 text-sm text-white bg-brand-600 px-4 py-2 rounded-xl hover:bg-brand-700 transition-colors font-medium">
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50">
                {['Customer Info', 'Product Details', 'Payment Method', 'Order Status', 'Action'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dashboardOrders.map((order) => {
                const status  = statusConfig[order.orderStatus]  ?? fallbackStatus;
                const payment = paymentConfig[order.paymentStatus] ?? fallbackPayment;

                return (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    {/* Customer */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-xs font-bold text-brand-700 flex-shrink-0">
                          {order.customer.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{order.customer}</p>
                          <p className="text-xs text-gray-400">{order.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Product */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                          <Image src={order.image} alt={order.product} fill className="object-cover" sizes="40px" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-gray-900">{order.product}</p>
                          <p className="text-xs text-gray-400">Size: {order.size} | Color: {order.color}</p>
                        </div>
                      </div>
                    </td>

                    {/* Payment */}
                    <td className="px-5 py-4">
                      <div>
                        <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full ${payment.className}`}>
                          {payment.label}
                        </span>
                        {order.txn && (
                          <p className="text-xs text-gray-400 mt-1">TXN: {order.txn}</p>
                        )}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex text-xs font-bold px-3 py-1.5 rounded-full ${status.className}`}>
                        {status.label}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4">
                      <button className="text-sm font-semibold text-brand-600 hover:text-brand-800 hover:underline transition-colors">
                        Update Status
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-50">
          <p className="text-xs text-gray-500">Showing 1 to {dashboardOrders.length} of 42 pending orders</p>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-sm">‹</button>
            {[1, 2, 3].map(n => (
              <button key={n} className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${n === 1 ? 'bg-brand-600 text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{n}</button>
            ))}
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-sm">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
