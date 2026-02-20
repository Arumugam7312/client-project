import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, Download, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { orders, orderStatusConfig, paymentStatusConfig } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Orders – Admin',
  robots: { index: false, follow: false },
};

export default function AdminOrdersPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Orders</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and process customer orders</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter size={15} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
            <Download size={15} /> Export CSV
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'All Orders', count: orders.length, color: 'bg-gray-100 text-gray-700' },
          { label: 'Pending', count: orders.filter(o => o.orderStatus === 'pending').length, color: 'bg-yellow-100 text-yellow-700' },
          { label: 'Processing', count: orders.filter(o => o.orderStatus === 'processing').length, color: 'bg-blue-100 text-blue-700' },
          { label: 'Shipped', count: orders.filter(o => o.orderStatus === 'shipped').length, color: 'bg-indigo-100 text-indigo-700' },
          { label: 'Delivered', count: orders.filter(o => o.orderStatus === 'delivered').length, color: 'bg-green-100 text-green-700' },
        ].map(stat => (
          <button key={stat.label} className={`${stat.color} rounded-xl px-4 py-2.5 text-center hover:opacity-80 transition-opacity`}>
            <p className="font-bold text-lg">{stat.count}</p>
            <p className="text-xs font-medium">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="search" placeholder="Search by order ID, customer, product..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['Order ID', 'Customer', 'Product', 'Qty', 'Amount', 'Payment', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const status = orderStatusConfig[order.orderStatus];
                const payment = paymentStatusConfig[order.paymentStatus];
                return (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <Link href="#" className="font-mono text-sm font-bold text-brand-600 hover:underline">{order.id}</Link>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{order.customer}</p>
                        <p className="text-xs text-gray-400">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                          <Image src={order.image} alt={order.product} fill className="object-cover" sizes="36px" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-900 max-w-[140px] truncate">{order.product}</p>
                          <p className="text-xs text-gray-400">{order.size} / {order.color}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-700 font-medium">{order.quantity}</td>
                    <td className="px-4 py-4 text-sm font-bold text-gray-900">₹{order.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${payment.className}`}>{payment.label}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1.5 rounded-full ${status.className}`}>{status.label}</span>
                    </td>
                    <td className="px-4 py-4 text-xs text-gray-500">{order.date}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/track-order?id=${order.id}`} className="text-brand-600 hover:text-brand-800 transition-colors">
                          <Eye size={15} />
                        </Link>
                        <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 outline-none focus:border-brand-400">
                          <option>Update</option>
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-50">
          <p className="text-xs text-gray-500">Showing 1–{orders.length} of {orders.length} orders</p>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400"><ChevronLeft size={15} /></button>
            <button className="w-8 h-8 rounded-lg bg-brand-600 text-white text-sm font-bold">1</button>
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400"><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
