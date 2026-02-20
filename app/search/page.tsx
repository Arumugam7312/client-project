import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, SlidersHorizontal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Search Products – CustomTees India',
  description: 'Search our full collection of premium custom T-shirts.',
};

const suggestions = ['Oversized Tee', 'Black Tee', 'Hoodie', 'Graphic Print', 'White T-shirt', 'Vintage', 'Summer Collection'];

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || '';

  const results = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
          (p.description || '').toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <form method="GET">
            <div className="relative">
              <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                name="q"
                type="text"
                defaultValue={query}
                placeholder="Search for T-shirts, hoodies, designs..."
                className="w-full pl-14 pr-6 py-4 border-2 border-gray-200 rounded-2xl text-base outline-none focus:border-brand-500 transition-colors"
                autoFocus
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
                Search
              </button>
            </div>
          </form>

          {/* Suggestions */}
          {!query && (
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <Link
                    key={s}
                    href={`/search?q=${encodeURIComponent(s)}`}
                    className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-full hover:bg-brand-100 hover:text-brand-700 transition-colors"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {query && (
          <>
            {/* Results header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {results.length > 0 ? (
                    <>{results.length} result{results.length !== 1 ? 's' : ''} for <span className="text-brand-600">&quot;{query}&quot;</span></>
                  ) : (
                    <>No results for <span className="text-brand-600">&quot;{query}&quot;</span></>
                  )}
                </h1>
              </div>
              {results.length > 0 && (
                <button className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 hover:border-brand-400 transition-colors">
                  <SlidersHorizontal size={15} />
                  Sort & Filter
                </button>
              )}
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={28} className="text-gray-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-700 mb-2">No products found</h2>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  We couldn&apos;t find anything matching &quot;{query}&quot;. Try a different keyword or browse our collection.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/shop" className="btn-primary">Browse All Products</Link>
                  <Link href="/customize" className="btn-outline">Custom Design</Link>
                </div>
                <div className="mt-8">
                  <p className="text-sm text-gray-400 mb-3">Try these popular searches:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((s) => (
                      <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="bg-gray-100 text-gray-600 text-sm px-3 py-1.5 rounded-full hover:bg-brand-100 hover:text-brand-700 transition-colors">
                        {s}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* When no query - show trending */}
        {!query && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Now</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
