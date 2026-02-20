import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShoppingCart, Zap, MessageCircle, ChevronRight, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/lib/data';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.name} – CustomTees India`,
    description: product.description || `Buy ${product.name} at ₹${product.price}. Premium quality, manual fulfillment, UPI payment accepted.`,
    alternates: {
      canonical: `https://customtees.in/product/${product.slug}`,
    },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
      type: 'website',
    },
  };
}

const colorNames: Record<string, string> = {
  '#000000': 'Black',
  '#FFFFFF': 'White',
  '#1e3a6e': 'Navy Blue',
  '#2d6a4f': 'Forest Green',
  '#4a7c68': 'Teal',
  '#1a1a2e': 'Dark Navy',
};

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-brand-600 transition-colors">Collections</Link>
          <ChevronRight size={14} />
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Images */}
          <div>
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50 mb-4">
              <Image
                src={product.image}
                alt={`${product.name} – CustomTees`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {[product.image, product.image, product.image].map((img, i) => (
                <button
                  key={i}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-colors ${
                    i === 0 ? 'border-brand-600' : 'border-gray-200 hover:border-brand-300'
                  }`}
                >
                  <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div>
            {product.badge && (
              <span className="badge bg-orange-100 text-orange-700 mb-3 inline-block">{product.badge}</span>
            )}

            <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-base ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                ))}
              </div>
              <span className="text-sm text-gray-500">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl font-extrabold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="badge bg-green-100 text-green-700">{discount}% OFF</span>
                </>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Color selector */}
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Select Color</p>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    title={colorNames[color] || color}
                    className={`w-9 h-9 rounded-full border-4 transition-all ${
                      i === 0 ? 'border-brand-600 scale-110' : 'border-white shadow-md hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-700">Select Size</p>
                <button className="text-xs text-brand-600 underline underline-offset-2">Size Guide</button>
              </div>
              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size, i) => (
                  <button
                    key={size}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                      i === 2
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-gray-200 text-gray-700 hover:border-brand-400 hover:text-brand-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 mb-6">
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-4 rounded-2xl font-bold text-base hover:bg-brand-700 transition-colors"
              >
                <ShoppingCart size={18} />
                ADD TO CART
              </Link>
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-4 rounded-2xl font-bold text-base hover:bg-gray-800 transition-colors"
              >
                <Zap size={18} />
                BUY IT NOW
              </Link>
            </div>

            {/* Trust badges */}
            <div className="border border-gray-100 rounded-2xl p-4 space-y-3 relative">
              <div className="flex items-start gap-3">
                <Check size={16} className="text-brand-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-gray-900">Manual Fulfillment</p>
                  <p className="text-xs text-gray-500">Every order is hand-checked for quality before shipping.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check size={16} className="text-brand-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-gray-900">UPI Payment Accepted</p>
                  <p className="text-xs text-gray-500">Secure payments via GPay, PhonePe, and more.</p>
                </div>
              </div>
              {/* Chat button */}
              <button className="absolute -bottom-4 right-4 bg-green-500 text-white flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-lg hover:bg-green-600 transition-colors">
                <MessageCircle size={15} />
                Chat with Designer
              </button>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10" aria-label="Product specifications">
          {[
            { title: 'Fabric Details', items: product.fabricDetails || [] },
            { title: 'Features', items: product.features || [] },
            { title: 'Care Instructions', items: product.careInstructions || [] },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-gray-500 mb-4">{section.title}</h2>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-brand-600 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.description,
              image: product.image,
              brand: { '@type': 'Brand', name: 'CustomTees' },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: product.price,
                availability: 'https://schema.org/InStock',
                seller: { '@type': 'Organization', name: 'CustomTees' },
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviews,
              },
            }),
          }}
        />
      </main>

      <Footer />
    </>
  );
}
