import type { Metadata } from 'next';
import { Store, Bell, Truck, CreditCard, Users, Shield, Save } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Settings – Admin',
  robots: { index: false, follow: false },
};

const tabs = [
  { icon: Store, label: 'Store Info' },
  { icon: CreditCard, label: 'UPI / Payments' },
  { icon: Truck, label: 'Shipping' },
  { icon: Bell, label: 'Notifications' },
  { icon: Users, label: 'Team Access' },
  { icon: Shield, label: 'Security' },
];

export default function AdminSettingsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Manage your store configuration and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 h-fit">
          {tabs.map((tab, i) => (
            <button key={tab.label} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-1 ${i === 0 ? 'bg-brand-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-5">
          {/* Store Info */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><Store size={18} className="text-brand-600" /> Store Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Store Name', val: 'CustomTees India', type: 'text' },
                { label: 'Owner Name', val: 'Alex Store Manager', type: 'text' },
                { label: 'Email', val: 'hello@customtees.in', type: 'email' },
                { label: 'WhatsApp Number', val: '+91 99999 99999', type: 'tel' },
                { label: 'GST Number', val: '29AABCT1332L1ZX', type: 'text' },
                { label: 'City', val: 'Tiruppur, Tamil Nadu', type: 'text' },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">{field.label}</label>
                  <input type={field.type} defaultValue={field.val} className="input-field" />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Store Description</label>
                <textarea rows={3} defaultValue="High-quality, hand-fulfilled custom T-shirts delivered to your doorstep. Created with passion in India." className="input-field resize-none" />
              </div>
            </div>
          </section>

          {/* UPI Settings */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><CreditCard size={18} className="text-brand-600" /> UPI Payment Settings</h2>
            <div className="space-y-4">
              {[
                { label: 'Primary UPI ID (HDFC)', val: 'customtees@okhdfcbank' },
                { label: 'Secondary UPI ID (Axis)', val: 'customtees@okaxis' },
                { label: 'PhonePe UPI ID', val: 'customtees@ybl' },
                { label: 'Merchant Name (shows in UPI apps)', val: 'CustomTees India' },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">{field.label}</label>
                  <input type="text" defaultValue={field.val} className="input-field font-mono text-sm" />
                </div>
              ))}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
                <strong>Note:</strong> All UPI payments are manually verified by your team. Ensure UPI IDs are correct to avoid payment failures.
              </div>
            </div>
          </section>

          {/* Shipping */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><Truck size={18} className="text-brand-600" /> Shipping Configuration</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Warehouse Address', val: 'Plot 45, SIDCO Industrial Estate, Tiruppur – 641602' },
                { label: 'Default Courier', val: 'Bluedart' },
                { label: 'Express Courier', val: 'Delhivery' },
                { label: 'Free Shipping Above (₹)', val: '499' },
                { label: 'Standard Delivery Days', val: '4-6' },
                { label: 'Express Delivery Days', val: '2-3' },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">{field.label}</label>
                  <input type="text" defaultValue={field.val} className="input-field" />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-brand-600" />
                Enable free shipping for all orders
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-brand-600" />
                Auto-send tracking SMS
              </label>
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><Bell size={18} className="text-brand-600" /> Notification Preferences</h2>
            <div className="space-y-3">
              {[
                { label: 'New Order Placed', subLabel: 'Get notified when a new order arrives', enabled: true },
                { label: 'Payment Received', subLabel: 'Alert when UPI payment screenshot is submitted', enabled: true },
                { label: 'Low Stock Alert', subLabel: 'Notify when stock drops below 10 units', enabled: true },
                { label: 'Customer Message', subLabel: 'WhatsApp message from customer', enabled: false },
                { label: 'Daily Summary', subLabel: 'End-of-day sales report via email', enabled: true },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.subLabel}</p>
                  </div>
                  <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${item.enabled ? 'bg-brand-600' : 'bg-gray-200'}`}>
                    <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Save button */}
          <div className="flex justify-end gap-3">
            <button className="border border-gray-200 px-6 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button className="flex items-center gap-2 bg-brand-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-700 transition-colors">
              <Save size={15} /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
