import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CustomTees – Design Your Own Style',
    template: '%s | CustomTees',
  },
  description:
    'High-quality, hand-fulfilled custom T-shirts delivered to your doorstep. Create unique designs or browse our collection. Pay easily via UPI.',
  keywords: [
    'custom t-shirts',
    'custom tees',
    'oversized t-shirts',
    'UPI payment',
    'India',
    'design your own t-shirt',
    'premium cotton',
    'manual fulfillment',
  ],
  openGraph: {
    title: 'CustomTees – Design Your Own Style',
    description:
      'High-quality, hand-fulfilled custom T-shirts delivered to your doorstep.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'CustomTees',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CustomTees – Design Your Own Style',
    description:
      'High-quality, hand-fulfilled custom T-shirts delivered to your doorstep.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
