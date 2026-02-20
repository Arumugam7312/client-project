import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Plus, AlertTriangle, TrendingUp, Package } from 'lucide-react';
import { inventoryItems } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Inventory – Admin',
  robots: { index: false, follow: false },
};

const statusConfig = {
  in_stock: { label: 'In Stock', className: 'bg-green-100 text-green-700' },
  low_stock: { label: 'Low Stock', className: 'bg-orange-100 text-orange-700' },
  out_of_stock: { label: 'Out of Stock', className: 'bg-red-100 text-red-700' },
};

export default function AdminInventoryPage() {
  const totalValue = inventoryItems.reduce((sum, i) => sum + i.stock * i.price, 0);
  const lowStock = inventoryItems.filter(i => i.status === 'low_stock').length;
  const outOfStock = inventoryItems.filter(i => i.status === 'out_of_stock').length;
  const totalUnits = inventoryItems.reduce((sum, i) => sum + i.stock, 0);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage stock levels and product variants</p>
        </div>
        <Link href="/admin/add-product" className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
          <Plus size={15} /> Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Products', value: inventoryItems.length, icon: Package, color: 'bg-blue-50 text-blue-600' },
          { label: 'Total Units', value: totalUnits, icon: TrendingUp, color: 'bg-green-50 text-green-600' },
          { label: 'Low Stock Alerts', value: lowStock, icon: AlertTriangle, color: 'bg-orange-50 text-orange-600' },
          { label: 'Out of Stock', value: outOfStock, icon: AlertTriangle, color: 'bg-red-50 text-red-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={16} />
              </div>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Stock value banner */}
      <div className="bg-brand-600 rounded-2xl p-4 flex items-center justify-between mb-6 text-white">
        <div>
          <p className="text-brand-200 text-xs font-semibold mb-0.5">Total Inventory Value</p>
          <p className="text-2xl font-extrabold">₹{totalValue.toLocaleString('en-IN')}</p>
        </div>
        <div className="text-right">
          <p className="text-brand-200 text-xs">Based on current stock × price</p>
        </div>
      </div>

      {/* Low stock alert */}
      {(lowStock > 0 || outOfStock > 0) && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 mb-6">
          <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 text-sm">Stock Alert</p>
            <p className="text-amber-700 text-xs">{lowStock} product{lowStock !== 1 ? 's' : ''} running low, {outOfStock} out of stock. Restock soon to avoid missed orders.</p>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="search" placeholder="Search products by name or SKU..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['Product', 'SKU', 'Category', 'Price', 'Stock', 'Sold', 'Sizes', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => {
                const status = statusConfig[item.status];
                return (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="44px" />
                        </div>
                        <p className="font-semibold text-sm text-gray-900 max-w-[150px] leading-tight">{item.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs font-mono text-gray-500">{item.sku}</td>
                    <td className="px-4 py-4 text-xs text-gray-600">{item.category}</td>
                    <td className="px-4 py-4 text-sm font-bold text-gray-900">₹{item.price}</td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-bold ${item.stock === 0 ? 'text-red-600' : item.stock < 10 ? 'text-orange-600' : 'text-green-600'}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{item.sold}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(item.sizes).map(([size, count]) => (
                          <span key={size} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${count === 0 ? 'bg-red-50 text-red-400' : 'bg-gray-100 text-gray-600'}`}>
                            {size}:{count}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}>{status.label}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button className="text-xs text-brand-600 font-semibold hover:underline">Edit</button>
                        <button className="text-xs text-green-600 font-semibold hover:underline">Restock</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4 border-t border-gray-50">
          <p className="text-xs text-gray-500">Showing {inventoryItems.length} products · Last updated Dec 18, 2024</p>
        </div>
      </div>
    </div>
  );
}
