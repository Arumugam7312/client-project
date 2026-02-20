import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Package, Shield, Leaf, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export const metadata: Metadata = {
  title: 'CustomTees – Design Your Own Style | Premium Custom T-Shirts India',
  description:
    'High-quality, hand-fulfilled custom T-shirts delivered to your doorstep. Create unique designs or browse our collection. Pay easily via UPI. Free shipping across India.',
  alternates: {
    canonical: 'https://customtees.in',
  },
};

const features = [
  {
    icon: Package,
    title: 'Manual Fulfillment',
    desc: 'Every order is hand-checked and packed by our team to ensure perfect quality every time.',
  },
  {
    icon: Shield,
    title: 'Secure UPI Payments',
    desc: 'Pay instantly via Google Pay, PhonePe, or any UPI app. Simple, fast, and completely secure.',
  },
  {
    icon: Leaf,
    title: 'Premium Cotton',
    desc: 'We use only 100% bio-washed combed cotton for that ultra-soft feel and long-lasting fit.',
  },
];

const bestSellers = products.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="hero-gradient min-h-[85vh] flex items-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-20 right-20 w-96 h-96 bg-brand-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16">
              {/* Left */}
              <div className="animate-fade-up">
                <div className="inline-flex items-center gap-2 bg-white/80 border border-brand-200 rounded-full px-4 py-1.5 mb-6">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">Premium Quality Fulfillment</span>
                </div>

                <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
                  Design Your{' '}
                  <span className="text-brand-600" style={{ fontFamily: 'var(--font-playfair)' }}>Own Style</span>
                </h1>

                <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-md">
                  High-quality, hand-fulfilled custom T-shirts delivered to your doorstep. Create unique designs or browse our collection. Pay easily via <strong>UPI</strong>.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link href="/shop" className="btn-primary text-base px-8 py-3.5">
                    Shop Now <ArrowRight size={18} />
                  </Link>
                  <Link href="/customize" className="btn-outline text-base px-8 py-3.5">
                    Customize
                  </Link>
                </div>

                {/* Social proof */}
                <div className="flex items-center gap-3 mt-10">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-brand-100 overflow-hidden">
                        <Image
                          src={`https://i.pravatar.cc/40?img=${i + 10}`}
                          alt="Customer"
                          width={36}
                          height={36}
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">5.0 rating from 2,000+ customers</p>
                  </div>
                </div>
              </div>

              {/* Right - Product image */}
              <div className="relative animate-fade-in">
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl aspect-square max-w-md mx-auto">
                  <Image
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"
                    alt="Premium white custom T-shirt – CustomTees India"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                  {/* Rating badge */}
                  <div className="absolute bottom-4 left-4 bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <Star size={18} className="text-green-500 fill-green-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">5.0 Rating</p>
                      <p className="text-xs text-gray-500">From 2,000+ customers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-white" aria-labelledby="features-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="features-heading" className="sr-only">Why Choose CustomTees</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((f) => (
                <article key={f.title} className="card p-6 hover:border-brand-200 transition-colors border">
                  <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                    <f.icon size={22} className="text-brand-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-20" aria-labelledby="bestsellers-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 id="bestsellers-heading" className="section-title">Our Best Sellers</h2>
                <p className="text-gray-500 mt-2 max-w-md">
                  Discover the designs our community is loving right now. High-quality prints that never fade.
                </p>
              </div>
              <Link href="/shop" className="hidden sm:flex items-center gap-1 text-brand-600 font-semibold text-sm hover:gap-2 transition-all">
                View all collection <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-10 sm:hidden">
              <Link href="/shop" className="btn-outline">
                View all collection <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-brand-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/4" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start Designing Your Custom Tee Today
            </h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">
              Upload your design, pick your size and color, and we&apos;ll handcraft it for you.
            </p>
            <Link href="/shop" className="bg-white text-brand-700 px-8 py-4 rounded-full font-bold text-base hover:bg-brand-50 transition-colors inline-flex items-center gap-2">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
