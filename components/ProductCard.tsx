import Link from 'next/link';
import Image from 'next/image';
import { Heart, Eye } from 'lucide-react';
import { Product, badgeColorMap } from '@/lib/data';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const badgeClass = product.badgeType ? badgeColorMap[product.badgeType] : '';

  return (
    <div className="product-card card group">
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition-colors">
          <Heart size={15} className="text-gray-400 hover:text-red-400 transition-colors" />
        </button>
        {/* Quick view on hover */}
        <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-xs text-center py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-1">
          <Eye size={13} />
          Quick View
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {product.badge && (
          <span className={`badge ${badgeClass} mb-2 inline-block`}>
            {product.badge}
          </span>
        )}
        <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1">{product.name}</h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        <p className="font-bold text-brand-700 text-base mb-3">₹{product.price.toLocaleString('en-IN')}</p>

        <Link
          href={`/product/${product.slug}`}
          className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white text-sm py-2.5 rounded-xl font-semibold hover:bg-brand-700 transition-colors"
        >
          <Eye size={15} />
          View Product
        </Link>
      </div>
    </div>
  );
}
