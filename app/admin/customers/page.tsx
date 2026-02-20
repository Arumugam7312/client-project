import type { Metadata } from 'next';
import Image from 'next/image';
import { Search, Download, Users, Crown, UserCheck } from 'lucide-react';
import { customers } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Customers – Admin',
  robots: { index: false, follow: false },
};

const statusConfig = {
  vip: { label: '⭐ VIP', className: 'bg-amber-100 text-amber-800' },
  active: { label: '● Active', className: 'bg-green-100 text-green-700' },
  inactive: { label: '○ Inactive', className: 'bg-gray-100 text-gray-600' },
};

export default function AdminCustomersPage() {
  const vipCount = customers.filter(c => c.status === 'vip').length;
  const activeCount = customers.filter(c => c.status === 'active').length;
  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-sm text-gray-500 mt-0.5">{customers.length} registered customers</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
          <Download size={15} /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Customers', value: customers.length, icon: Users, bg: 'bg-blue-50', ic: 'text-blue-600' },
          { label: 'VIP Customers', value: vipCount, icon: Crown, bg: 'bg-amber-50', ic: 'text-amber-600' },
          { label: 'Active (30d)', value: activeCount, icon: UserCheck, bg: 'bg-green-50', ic: 'text-green-600' },
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: Users, bg: 'bg-brand-50', ic: 'text-brand-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon size={18} className={stat.ic} />
            </div>
            <p className="text-xl font-extrabold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="search" placeholder="Search customers by name, email or city..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['Customer', 'Contact', 'City', 'Orders', 'Total Spent', 'Joined', 'Last Order', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => {
                const status = statusConfig[customer.status];
                return (
                  <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-9 h-9 rounded-full overflow-hidden bg-brand-100 flex-shrink-0">
                          <Image src={customer.avatar} alt={customer.name} fill sizes="36px" className="object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{customer.name}</p>
                          <p className="text-xs text-gray-400">{customer.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-xs text-gray-600">{customer.email}</p>
                      <p className="text-xs text-gray-400">{customer.phone}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{customer.city}</td>
                    <td className="px-4 py-4 text-sm font-bold text-gray-900 text-center">{customer.totalOrders}</td>
                    <td className="px-4 py-4 text-sm font-bold text-brand-700">₹{customer.totalSpent.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-4 text-xs text-gray-500">{customer.joinDate}</td>
                    <td className="px-4 py-4 text-xs text-gray-500">{customer.lastOrder}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}>{status.label}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button className="text-xs text-brand-600 font-semibold hover:underline">View</button>
                        <button className="text-xs text-gray-500 font-semibold hover:underline">Message</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4 border-t border-gray-50 flex items-center justify-between">
          <p className="text-xs text-gray-500">Showing {customers.length} customers</p>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-sm">‹</button>
            <button className="w-8 h-8 rounded-lg bg-brand-600 text-white text-sm font-bold">1</button>
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-sm">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
