import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Palette, Upload, Pencil, Type, ArrowRight, Check, Star, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { customDesigns } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Customize Your T-Shirt – CustomTees India',
  description: 'Design your own custom T-shirt online. Upload your artwork, choose colors, pick placement. Manual fulfillment with UPI payment across India.',
  alternates: { canonical: 'https://customtees.in/customize' },
};

const steps = [
  { num: '01', icon: Palette, title: 'Choose Base', desc: 'Pick your T-shirt style, color and size' },
  { num: '02', icon: Upload, title: 'Upload Design', desc: 'Upload your artwork – PNG, SVG, AI supported' },
  { num: '03', icon: Pencil, title: 'Place & Preview', desc: 'Position your design exactly where you want it' },
  { num: '04', icon: Type, title: 'Add Text', desc: 'Add custom text with 50+ fonts available' },
];

const printTypes = [
  { name: 'DTF Print', desc: 'High detail, vibrant colors. Best for complex designs.', price: '+₹0', popular: true },
  { name: 'Screen Print', desc: 'Durable & cost-effective for bulk orders.', price: '+₹0', popular: false },
  { name: 'Embroidery', desc: 'Premium raised look. Best for logos & minimal designs.', price: '+₹150', popular: false },
  { name: 'Vinyl Cut', desc: 'Clean, solid colors. Perfect for text and simple icons.', price: '+₹0', popular: false },
];

const faqs = [
  { q: 'What file formats can I upload?', a: 'We accept PNG (with transparent background preferred), SVG, AI, PSD, and high-resolution JPG files (300 DPI or higher).' },
  { q: 'What is the minimum order quantity?', a: 'We accept single piece orders with no minimum. For bulk orders (10+), contact us for special pricing.' },
  { q: 'How long does customization take?', a: 'Custom orders are processed and dispatched within 3–5 business days after UPI payment verification.' },
  { q: 'Can I see a mockup before ordering?', a: 'Yes! After uploading your design, our team sends a digital mockup via WhatsApp within 2 hours for your approval.' },
];

export default function CustomizePage() {
  const popularDesigns = customDesigns.filter(d => d.popular);
  const allDesigns = customDesigns;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-brand-600 to-purple-700 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Design Studio</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Create Your Custom Tee</h1>
            <p className="text-brand-100 text-lg max-w-xl mx-auto mb-8">Upload your design, choose your style, and we hand-craft it for you. No minimums. Pay via UPI.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#bases" className="bg-white text-brand-700 font-bold px-8 py-3.5 rounded-full hover:bg-brand-50 transition-colors flex items-center gap-2">
                Start Designing <ArrowRight size={18} />
              </Link>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="border-2 border-white/40 text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-white" aria-labelledby="how-it-works">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="how-it-works" className="section-title text-center mb-3">How It Works</h2>
            <p className="text-center text-gray-500 mb-12">Four simple steps to your perfect custom tee</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {steps.map((step) => (
                <div key={step.num} className="text-center">
                  <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                    <step.icon size={26} className="text-brand-600" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-600 text-white text-xs font-bold rounded-full flex items-center justify-center">{step.num}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Choose Base */}
        <section id="bases" className="py-16 bg-gray-50" aria-labelledby="choose-base">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 id="choose-base" className="section-title">Choose Your Base</h2>
                <p className="text-gray-500 mt-2">Select the perfect T-shirt style to start your design</p>
              </div>
              <div className="flex gap-2">
                {['All', 'Oversized', 'Regular', 'Hoodies', 'Polo', 'Sports'].map((cat, i) => (
                  <button key={cat} className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${i === 0 ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-200 text-gray-600 hover:border-brand-400'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {allDesigns.map((design) => (
                <article key={design.id} className="card group cursor-pointer hover:border-brand-300 border transition-all">
                  <div className="relative aspect-square bg-gray-50 overflow-hidden">
                    <Image src={design.image} alt={design.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="200px" />
                    {design.popular && (
                      <span className="absolute top-2 left-2 bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Popular</span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-xs text-gray-900 truncate">{design.name}</p>
                    <p className="text-[10px] text-gray-400 mb-2">{design.category}</p>
                    <div className="flex gap-1 mb-2">
                      {design.colors.slice(0, 4).map((c) => (
                        <span key={c} className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
                      ))}
                      {design.colors.length > 4 && <span className="text-[10px] text-gray-400">+{design.colors.length - 4}</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-700">From ₹{design.basePrice}</span>
                    </div>
                    <Link href={`/checkout`} className="mt-2 w-full flex items-center justify-center gap-1 bg-brand-600 text-white text-xs py-2 rounded-lg font-semibold hover:bg-brand-700 transition-colors">
                      Select
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Design Upload Zone */}
        <section className="py-16 bg-white" aria-labelledby="upload-design">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="upload-design" className="section-title text-center mb-3">Upload Your Design</h2>
            <p className="text-center text-gray-500 mb-10">Drag & drop your file or browse. We accept PNG, SVG, AI, PSD, JPG (300 DPI+)</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Upload box */}
              <div className="border-2 border-dashed border-brand-300 bg-brand-50/30 rounded-3xl p-12 text-center hover:border-brand-500 transition-colors cursor-pointer">
                <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload size={28} className="text-brand-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">Drop your file here</h3>
                <p className="text-sm text-gray-500 mb-4">or click to browse from your device</p>
                <button className="bg-brand-600 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-brand-700 transition-colors">
                  Browse Files
                </button>
                <p className="text-xs text-gray-400 mt-4">Max file size: 50MB | PNG with transparent background preferred</p>
              </div>

              {/* Print placement options */}
              <div className="space-y-4">
                <h3 className="font-bold text-gray-900">Print Placement</h3>
                {['Front Center', 'Back Full', 'Left Chest', 'Right Chest', 'Both Sleeves', 'All Over Print'].map((pos, i) => (
                  <label key={pos} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${i === 0 ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-300'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${i === 0 ? 'border-brand-600 bg-brand-600' : 'border-gray-300'}`}>
                        {i === 0 && <Check size={11} className="text-white" />}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{pos}</span>
                    </div>
                    {pos === 'All Over Print' && <span className="text-xs text-orange-600 font-semibold">+₹200</span>}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Print Types */}
        <section className="py-16 bg-gray-50" aria-labelledby="print-types">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="print-types" className="section-title text-center mb-3">Print Technology</h2>
            <p className="text-center text-gray-500 mb-10">Choose the right print method for your design</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {printTypes.map((pt, i) => (
                <div key={pt.name} className={`card p-5 border-2 ${i === 0 ? 'border-brand-500' : 'border-transparent'} hover:border-brand-300 transition-all cursor-pointer`}>
                  {pt.popular && (
                    <span className="badge bg-brand-100 text-brand-700 mb-3 inline-flex items-center gap-1">
                      <Star size={10} className="fill-brand-600" /> Most Popular
                    </span>
                  )}
                  <h3 className="font-bold text-gray-900 mb-1">{pt.name}</h3>
                  <p className="text-sm text-gray-500 mb-3 leading-relaxed">{pt.desc}</p>
                  <p className="text-sm font-bold text-brand-700">{pt.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Express Order CTA */}
        <section className="py-16 bg-gradient-to-br from-gray-900 to-brand-900 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap size={20} className="text-yellow-400" />
              <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">Express Service</span>
            </div>
            <h2 className="text-3xl font-extrabold mb-4">Need It Fast?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
              Our express service delivers in 2–3 business days. Chat with our design team on WhatsApp and we&apos;ll get it done.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3.5 rounded-full transition-colors flex items-center gap-2">
                💬 Chat on WhatsApp
              </a>
              <Link href="/shop" className="border-2 border-white/30 text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                Browse Ready Designs
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto px-4">
            <h2 id="faq-heading" className="section-title text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border border-gray-100 rounded-2xl p-5 hover:border-brand-200 transition-colors">
                  <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                    {faq.q}
                    <span className="text-brand-600 text-lg group-open:rotate-45 transition-transform inline-block">+</span>
                  </summary>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
