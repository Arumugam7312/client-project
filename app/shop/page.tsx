import type { Metadata } from 'next';
import { SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Shop All T-Shirts – CustomTees India',
  description:
    'Explore our full collection of premium custom T-shirts. Oversized, graphic tees, minimalist designs and more. Shop now and pay via UPI.',
  alternates: {
    canonical: 'https://customtees.in/shop',
  },
  openGraph: {
    title: 'Shop All T-Shirts – CustomTees India',
    description: 'Explore our full collection of premium custom T-shirts.',
  },
};

const categories = ['All Products', 'Oversized', 'Graphic Tees', 'Minimalist', 'Summer Edit'];

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const activeCategory = searchParams.category || 'All Products';
  const filtered =
    activeCategory === 'All Products'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Explore Our Collection</h1>
          <p className="text-gray-500 max-w-lg">
            Premium custom T-shirts designed for comfort. Secure your style with easy UPI payments and personalized manual fulfillment.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <nav className="flex flex-wrap gap-2" aria-label="Product categories">
            {categories.map((cat) => (
              <a
                key={cat}
                href={`/shop?category=${encodeURIComponent(cat)}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeCategory === cat
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-brand-400 hover:text-brand-600'
                }`}
              >
                {cat}
              </a>
            ))}
          </nav>

          <button className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 hover:border-brand-400 transition-colors">
            <SlidersHorizontal size={15} />
            Sort by: Featured
          </button>
        </div>

        {/* Product Grid */}
        <section aria-label="Product listings">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">No products found in this category.</p>
            </div>
          )}
        </section>

        {/* Pagination */}
        <nav className="flex justify-center items-center gap-2 mt-14" aria-label="Product pagination">
          <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-400 transition-colors">
            <ChevronLeft size={16} />
          </button>
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                n === 1
                  ? 'bg-brand-600 text-white'
                  : 'border border-gray-200 text-gray-600 hover:border-brand-400'
              }`}
            >
              {n}
            </button>
          ))}
          <span className="text-gray-400 text-sm">...</span>
          <button className="w-9 h-9 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:border-brand-400 transition-colors">
            12
          </button>
          <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-400 transition-colors">
            <ChevronRight size={16} />
          </button>
        </nav>
      </main>

      <Footer />
    </>
  );
}
