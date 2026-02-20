import type { Metadata } from 'next';
import { Search, Download, IndianRupee, CheckCircle, Clock, XCircle } from 'lucide-react';
import { payments } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Payments – Admin',
  robots: { index: false, follow: false },
};

const statusConfig = {
  verified: { label: 'Verified', className: 'bg-green-100 text-green-700', icon: CheckCircle },
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700', icon: Clock },
  failed: { label: 'Failed', className: 'bg-red-100 text-red-700', icon: XCircle },
  refunded: { label: 'Refunded', className: 'bg-gray-100 text-gray-600', icon: IndianRupee },
};

const methodColors: Record<string, string> = {
  GPay: 'bg-blue-100 text-blue-700',
  PhonePe: 'bg-purple-100 text-purple-700',
  Paytm: 'bg-sky-100 text-sky-700',
  UPI: 'bg-brand-100 text-brand-700',
};

export default function AdminPaymentsPage() {
  const totalVerified = payments.filter(p => p.status === 'verified').reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0);
  const totalFailed = payments.filter(p => p.status === 'failed').reduce((s, p) => s + p.amount, 0);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-500 mt-0.5">UPI transaction history and verification</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
          <Download size={15} /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-green-700 mb-2 flex items-center gap-1"><CheckCircle size={13} /> Verified Amount</p>
          <p className="text-2xl font-extrabold text-green-800">₹{totalVerified.toLocaleString('en-IN')}</p>
          <p className="text-xs text-green-600 mt-1">{payments.filter(p => p.status === 'verified').length} transactions</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-yellow-700 mb-2 flex items-center gap-1"><Clock size={13} /> Pending Verification</p>
          <p className="text-2xl font-extrabold text-yellow-800">₹{totalPending.toLocaleString('en-IN')}</p>
          <p className="text-xs text-yellow-600 mt-1">{payments.filter(p => p.status === 'pending').length} transactions</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
          <p className="text-xs font-bold text-red-700 mb-2 flex items-center gap-1"><XCircle size={13} /> Failed Payments</p>
          <p className="text-2xl font-extrabold text-red-800">₹{totalFailed.toLocaleString('en-IN')}</p>
          <p className="text-xs text-red-600 mt-1">{payments.filter(p => p.status === 'failed').length} transactions</p>
        </div>
      </div>

      {/* UPI IDs */}
      <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 mb-6">
        <p className="text-xs font-bold text-brand-700 mb-2">Our UPI IDs for Receiving Payments</p>
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'customtees@okhdfcbank', method: 'HDFC' },
            { id: 'customtees@okaxis', method: 'Axis' },
            { id: 'customtees@ybl', method: 'PhonePe' },
          ].map(upi => (
            <div key={upi.id} className="bg-white border border-brand-200 rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="font-mono text-xs text-gray-700">{upi.id}</span>
              <span className="text-xs text-brand-600 font-semibold">{upi.method}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="search" placeholder="Search by Order ID, customer or TXN ID..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['Payment ID', 'Order ID', 'Customer', 'Amount', 'Method', 'UPI ID', 'TXN ID', 'Date & Time', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.map((pay) => {
                const status = statusConfig[pay.status];
                return (
                  <tr key={pay.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4 text-xs font-mono text-gray-500">{pay.id}</td>
                    <td className="px-4 py-4 text-xs font-bold text-brand-600">{pay.orderId}</td>
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{pay.customer}</td>
                    <td className="px-4 py-4 text-sm font-bold text-gray-900">₹{pay.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${methodColors[pay.method] || 'bg-gray-100 text-gray-700'}`}>{pay.method}</span>
                    </td>
                    <td className="px-4 py-4 text-xs font-mono text-gray-500">{pay.upiId}</td>
                    <td className="px-4 py-4 text-xs font-mono text-gray-600">{pay.txnId}</td>
                    <td className="px-4 py-4 text-xs text-gray-500">{pay.date}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}>
                        <status.icon size={11} /> {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {pay.status === 'pending' ? (
                        <button className="text-xs bg-green-500 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                          Verify
                        </button>
                      ) : pay.status === 'verified' ? (
                        <button className="text-xs text-gray-400 font-medium cursor-default">Verified ✓</button>
                      ) : (
                        <button className="text-xs text-brand-600 font-semibold hover:underline">Review</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4 border-t border-gray-50">
          <p className="text-xs text-gray-500">Showing {payments.length} transactions · Total collected: ₹{(totalVerified).toLocaleString('en-IN')}</p>
        </div>
      </div>
    </div>
  );
}
