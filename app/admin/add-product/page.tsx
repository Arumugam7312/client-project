import type { Metadata } from 'next';
import { Upload, AlertTriangle, Plus, X } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Add New Product',
  robots: { index: false, follow: false },
};

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const selectedSizes = ['S', 'M', 'L'];

const colors = [
  { name: 'Pitch Black', hex: '#000000' },
  { name: 'Classic White', hex: '#f5f5f5' },
  { name: 'Primary Blue', hex: '#4060f0' },
];

export default function AddProductPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
        <span className="hover:text-brand-600 cursor-pointer">Admin</span>
        <span className="mx-2">›</span>
        <span className="hover:text-brand-600 cursor-pointer">Products</span>
        <span className="mx-2">›</span>
        <span className="text-gray-900 font-semibold">Add New Product</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Add New Product</h1>
        <p className="text-sm text-gray-500 mt-1">Fill in the details below to list a new T-shirt in your manual fulfillment store.</p>
      </div>

      <form aria-label="Add new product form">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Main form */}
          <div className="lg:col-span-2 space-y-6">
            {/* General Information */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-5">
                <span className="w-7 h-7 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 text-sm">ℹ</span>
                General Information
              </h2>

              <div className="space-y-5">
                <div>
                  <label htmlFor="productName" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Product Name
                  </label>
                  <input
                    id="productName"
                    type="text"
                    placeholder="e.g. Classic Oversized Cotton T-Shirt"
                    className="input-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="price" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Price (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">₹</span>
                      <input
                        id="price"
                        type="number"
                        defaultValue={999}
                        className="input-field pl-8"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="stock" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Stock Quantity
                    </label>
                    <input
                      id="stock"
                      type="number"
                      defaultValue={100}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="rating" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Initial Rating (1-5)
                    </label>
                    <span className="text-sm font-bold text-brand-600">4.5</span>
                  </div>
                  <input
                    id="rating"
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    defaultValue="4.5"
                    className="w-full accent-brand-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>1</span>
                    <span>5</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Variations */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-5">
                <span className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-sm">🎨</span>
                Variations
              </h2>

              {/* Sizes */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
                  Available Sizes
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`px-5 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                        selectedSizes.includes(size)
                          ? 'border-brand-600 text-brand-700 bg-brand-50'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
                  Available Colors
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <div
                      key={color.name}
                      className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5"
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-gray-200 flex-shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-sm text-gray-700 font-medium">{color.name}</span>
                      <button type="button" className="text-gray-400 hover:text-gray-600 ml-1">
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="flex items-center gap-1.5 border border-dashed border-gray-300 rounded-full px-3 py-1.5 text-sm text-gray-500 hover:border-brand-400 hover:text-brand-600 transition-colors"
                  >
                    <Plus size={13} />
                    Add Color
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Media & Actions */}
          <div className="space-y-4">
            {/* Product Media */}
            <section className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-gray-500">🖼</span>
                Product Media
              </h2>

              {/* Upload area */}
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center mb-4 hover:border-brand-300 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Upload size={20} className="text-brand-600" />
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">Drag & drop image here</p>
                <p className="text-xs text-gray-500">
                  or <span className="text-brand-600 underline underline-offset-2">browse files</span>
                </p>
                <p className="text-xs text-gray-400 mt-2">Support JPEG, PNG, WEBP (Max 5MB)</p>
              </div>

              {/* Preview images */}
              <div className="flex gap-2">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-brand-400">
                  <Image
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&q=80"
                    alt="Product preview"
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <button
                  type="button"
                  className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:border-brand-300 transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </section>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200"
            >
              <Plus size={18} />
              Add Product
            </button>

            <button
              type="button"
              className="w-full py-3.5 rounded-2xl font-semibold text-gray-700 border-2 border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>

            {/* Manual fulfillment warning */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-2">
              <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-800 mb-0.5">Manual Fulfillment</p>
                <p className="text-xs text-amber-700">This product will require manual status updates after UPI payment confirmation.</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
