// ─── Types ─────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  badge?: string;
  badgeType?: 'new' | 'best' | 'limited' | 'vintage' | 'essentials' | 'artist' | 'popular' | 'summer';
  colors: string[];
  sizes: string[];
  image: string;
  description?: string;
  slug: string;
  fabricDetails?: string[];
  features?: string[];
  careInstructions?: string[];
  inStock: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  phone: string;
  product: string;
  productSlug: string;
  size: string;
  color: string;
  quantity: number;
  amount: number;
  paymentMethod: string;
  paymentStatus: 'verified' | 'awaiting' | 'failed';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  txn?: string;
  image: string;
  date: string;
  address: string;
  city: string;
  state: string;
  trackingId?: string;
  estimatedDelivery: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
  lastOrder: string;
  status: 'active' | 'inactive' | 'vip';
  avatar: string;
  city: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  image: string;
  price: number;
  stock: number;
  sold: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  sizes: Record<string, number>;
  colors: string[];
  lastUpdated: string;
}

export interface Payment {
  id: string;
  orderId: string;
  customer: string;
  amount: number;
  method: string;
  upiId: string;
  txnId: string;
  date: string;
  status: 'verified' | 'pending' | 'failed' | 'refunded';
}

export interface TrackingEvent {
  status: string;
  description: string;
  location: string;
  time: string;
  done: boolean;
}

export interface TrackedOrder {
  orderId: string;
  product: string;
  image: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  estimatedDelivery: string;
  trackingId: string;
  courier: string;
  customer: string;
  address: string;
  events: TrackingEvent[];
}

export interface CustomDesign {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  image: string;
  colors: string[];
  positions: string[];
  popular: boolean;
  description: string;
}

// ─── Products ────────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    id: '1',name: 'Classic Oversized Tee',price: 599,rating: 4.5,reviews: 42,category: 'Oversized',badge: 'New Arrival',badgeType: 'new',
    colors: ['#FFFFFF','#000000','#6464f2'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
    slug: 'classic-oversized-tee',inStock: true,tags: ['oversized','cotton','casual'],
    description: 'Elevate your everyday wardrobe with our Classic Oversized Tee. Crafted from 240 GSM 100% Organic Cotton, this shirt offers a relaxed silhouette with a structured fit that holds its shape wash after wash.',
    fabricDetails: ['240 GSM Heavyweight Fabric','100% Organic Super-Combed Cotton','Pre-shrunk & Bio-washed'],
    features: ['Dropped Shoulder Oversized Fit','Durable Ribbed Neckline','Fade-resistant Print Quality'],
    careInstructions: ['Machine wash cold, inside out','Do not iron directly on prints','Tumble dry low or hang dry'],
  },
  {
    id: '2',name: 'Urban Noir Minimalist',price: 799,rating: 5,reviews: 128,category: 'Graphic Tees',badge: 'Bestseller',badgeType: 'best',
    colors: ['#000000','#1a1a2e','#2d3a4a'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80',
    slug: 'urban-noir-minimalist',inStock: true,tags: ['minimalist','black','streetwear'],
    description: 'The Urban Noir Minimalist tee brings understated elegance to streetwear. Premium black cotton with a flawless drape.',
    fabricDetails: ['220 GSM Premium Cotton','Enzyme-washed for softness','Reinforced stitching'],
    features: ['Regular Collar Fit','Button-down style','Wrinkle resistant'],
    careInstructions: ['Machine wash cold','Iron on low heat','Do not bleach'],
  },
  {
    id: '3',name: 'Abstract Dream Tee',price: 899,rating: 4,reviews: 19,category: 'Graphic Tees',badge: 'Limited Edition',badgeType: 'limited',
    colors: ['#f0e6d3','#e8d5c4','#d4c4b0'],sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    slug: 'abstract-dream-tee',inStock: true,tags: ['graphic','art','limited'],
    description: 'Wear art. The Abstract Dream Tee features a one-of-a-kind abstract print inspired by modern art.',
    fabricDetails: ['200 GSM Cotton','Reactive dyed','Pre-washed'],
    features: ['All-over print','Crew neck','Regular fit'],
    careInstructions: ['Hand wash recommended','Cold water only','Air dry flat'],
  },
  {
    id: '4',name: 'Retro Wave Essential',price: 649,rating: 4.5,reviews: 56,category: 'Minimalist',badge: 'Vintage Collection',badgeType: 'vintage',
    colors: ['#f5f0dc','#e8dcc8','#d4c9a8'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&q=80',
    slug: 'retro-wave-essential',inStock: true,tags: ['vintage','retro','casual'],
    description: 'Nostalgia meets modern comfort. The Retro Wave Essential tee is your everyday staple.',
    fabricDetails: ['230 GSM Cotton-Poly blend','Garment dyed','Vintage wash'],
    features: ['Relaxed crew neck','Side seams','Tonal stitching'],
    careInstructions: ['Machine wash warm','Tumble dry medium','Iron if needed'],
  },
  {
    id: '5',name: 'Midnight Black Crew',price: 499,rating: 4.5,reviews: 210,category: 'Minimalist',badge: 'Essentials',badgeType: 'essentials',
    colors: ['#1a1a1a','#2d2d2d','#404040'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80',
    slug: 'midnight-black-crew',inStock: true,tags: ['black','essential','crew'],
    description: 'The essential black tee, perfected. A wardrobe staple made from ultra-soft cotton.',
    fabricDetails: ['210 GSM Cotton','Enzyme washed','Bio-finished'],
    features: ['Classic crew neck','Regular fit','Shoulder taping'],
    careInstructions: ['Machine wash cold','Do not bleach','Hang to dry'],
  },
  {
    id: '6',name: 'Bold Type Expression',price: 749,rating: 4,reviews: 34,category: 'Graphic Tees',badge: 'Artist Series',badgeType: 'artist',
    colors: ['#f5deb3','#ffe4b5','#ffd700'],sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1622445272461-c6580cab8755?w=500&q=80',
    slug: 'bold-type-expression',inStock: false,tags: ['typography','graphic','oversized'],
    description: 'Typography meets fashion. The Bold Type Expression tee features oversized graphic lettering.',
    fabricDetails: ['220 GSM Cotton','Screen-printed graphics','Pre-shrunk'],
    features: ['Oversized silhouette','Boxy fit','Drop shoulders'],
    careInstructions: ['Wash inside out','Cold water','Air dry preferred'],
  },
  {
    id: '7',name: 'Vintage Rocker Tee',price: 999,rating: 4.5,reviews: 87,category: 'Graphic Tees',badge: 'Popular',badgeType: 'popular',
    colors: ['#4a7c68','#3d6b5a','#2f5547'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80',
    slug: 'vintage-rocker-tee',inStock: true,tags: ['vintage','rock','graphic'],
    description: 'Channel rock-and-roll energy with this vintage-inspired graphic tee.',
    fabricDetails: ['240 GSM Heavy Cotton','Mineral washed','Distressed finish'],
    features: ['Distressed details','Raw edge neckline','Oversized fit'],
    careInstructions: ['Machine wash cold','Inside out','Low tumble dry'],
  },
  {
    id: '8',name: 'Mint Fresh Essential',price: 549,rating: 4,reviews: 12,category: 'Summer Edit',badge: 'Summer Vibe',badgeType: 'summer',
    colors: ['#98d4c0','#7ec8b5','#5ebba5'],sizes: ['XS','S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&q=80',
    slug: 'mint-fresh-essential',inStock: true,tags: ['summer','mint','lightweight'],
    description: 'Light, breezy and perfect for summer. The Mint Fresh Essential is your go-to warm weather tee.',
    fabricDetails: ['180 GSM Lightweight Cotton','Moisture-wicking','UPF 20+'],
    features: ['Slim regular fit','Crew neck','Reinforced seams'],
    careInstructions: ['Machine wash cold','Gentle cycle','Hang to dry'],
  },
  {
    id: '9',name: 'Premium Heavyweight Oversized Tee',price: 1299,originalPrice: 1999,rating: 4.8,reviews: 124,category: 'Oversized',badge: 'Best Seller',badgeType: 'best',
    colors: ['#000000','#FFFFFF','#1e3a6e','#2d6a4f'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1622445272461-c6580cab8755?w=500&q=80',
    slug: 'premium-heavyweight-oversized-tee',inStock: true,tags: ['premium','heavyweight','oversized'],
    description: 'Elevate your everyday wardrobe with our Premium Oversized Tee. Crafted from 240 GSM 100% Organic Cotton.',
    fabricDetails: ['240 GSM Heavyweight Fabric','100% Organic Super-Combed Cotton','Pre-shrunk & Bio-washed'],
    features: ['Dropped Shoulder Oversized Fit','Durable Ribbed Neckline','Fade-resistant Print Quality'],
    careInstructions: ['Machine wash cold, inside out','Do not iron directly on prints','Tumble dry low or hang dry'],
  },
  {
    id: '10',name: 'Ocean Drift Oversized',price: 799,rating: 4.3,reviews: 67,category: 'Oversized',badge: 'New Arrival',badgeType: 'new',
    colors: ['#0077b6','#00b4d8','#90e0ef'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80',
    slug: 'ocean-drift-oversized',inStock: true,tags: ['ocean','blue','oversized'],
    description: 'Inspired by ocean waves, this oversized tee brings a cool, coastal vibe to your wardrobe.',
    fabricDetails: ['230 GSM Organic Cotton','Reactive dyed','Pre-washed'],
    features: ['Wide boxy fit','Dropped shoulders','Ribbed hem'],
    careInstructions: ['Machine wash cold','Do not bleach','Hang dry'],
  },
  {
    id: '11',name: 'Dreamer Lavender Hoodie',price: 1299,originalPrice: 1599,rating: 4.7,reviews: 93,category: 'Hoodies',badge: 'Popular',badgeType: 'popular',
    colors: ['#c8b6e2','#b8a4d8','#a68cc8'],sizes: ['S','M','L','XL','XXL'],
    image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&q=80',
    slug: 'dreamer-lavender-hoodie',inStock: true,tags: ['hoodie','lavender','cozy'],
    description: 'Soft, dreamy, and incredibly cozy. The Dreamer Lavender Hoodie is your go-to for chilly evenings.',
    fabricDetails: ['320 GSM Fleece Cotton','Brushed interior','Pre-shrunk'],
    features: ['Kangaroo pocket','Adjustable drawstring','Ribbed cuffs'],
    careInstructions: ['Machine wash cold','Tumble dry low','Do not iron on print'],
  },
  {
    id: '12',name: 'Forest Essential Tee',price: 649,rating: 4.2,reviews: 38,category: 'Minimalist',badge: 'Essentials',badgeType: 'essentials',
    colors: ['#2d6a4f','#40916c','#52b788'],sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&q=80',
    slug: 'forest-essential-tee',inStock: true,tags: ['forest','green','essential'],
    description: 'Nature-inspired minimalism. The Forest Essential Tee in deep green tones is earthy and effortless.',
    fabricDetails: ['220 GSM Combed Cotton','Bio-washed','Enzyme treated'],
    features: ['Classic crew neck','Regular fit','Double-needle hem'],
    careInstructions: ['Machine wash cold','Inside out','Hang dry'],
  },
];

// ─── Orders ──────────────────────────────────────────────────────────────────

export const orders: Order[] = [
  { id:'TS-82931',customer:'Rahul Sharma',email:'rahul@example.com',phone:'+91 98765 43210',product:'Classic Oversized Tee',productSlug:'classic-oversized-tee',size:'XL',color:'Navy',quantity:1,amount:599,paymentMethod:'GPay',paymentStatus:'verified',orderStatus:'pending',txn:'98452100x',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80',date:'2024-12-18',address:'42, MG Road, Koramangala',city:'Bengaluru',state:'Karnataka',trackingId:'BD123456789IN',estimatedDelivery:'Dec 22, 2024' },
  { id:'TS-82930',customer:'Anita Rao',email:'anita.rao@mail.in',phone:'+91 87654 32109',product:'Urban Noir Minimalist',productSlug:'urban-noir-minimalist',size:'M',color:'White',quantity:2,amount:1598,paymentMethod:'PhonePe',paymentStatus:'awaiting',orderStatus:'processing',image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&q=80',date:'2024-12-17',address:'15, Jubilee Hills, Rd No 36',city:'Hyderabad',state:'Telangana',estimatedDelivery:'Dec 23, 2024' },
  { id:'TS-82929',customer:'Vikram Singh',email:'vik.singh@provider.com',phone:'+91 76543 21098',product:'Midnight Black Crew',productSlug:'midnight-black-crew',size:'L',color:'Black',quantity:1,amount:499,paymentMethod:'UPI',paymentStatus:'verified',orderStatus:'shipped',txn:'74521009y',image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=100&q=80',date:'2024-12-15',address:'B-204, Sector 62',city:'Noida',state:'Uttar Pradesh',trackingId:'BD987654321IN',estimatedDelivery:'Dec 20, 2024' },
  { id:'TS-82928',customer:'Sneha Patel',email:'sneha_p@workspace.co',phone:'+91 65432 10987',product:'Classic Oversized Tee',productSlug:'classic-oversized-tee',size:'S',color:'Red',quantity:1,amount:599,paymentMethod:'Paytm',paymentStatus:'verified',orderStatus:'delivered',txn:'63214587z',image:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=100&q=80',date:'2024-12-10',address:'9, Sardar Patel Marg',city:'Ahmedabad',state:'Gujarat',trackingId:'BD456789123IN',estimatedDelivery:'Dec 15, 2024' },
  { id:'TS-82927',customer:'Arjun Menon',email:'arjun.m@techco.in',phone:'+91 54321 09876',product:'Dreamer Lavender Hoodie',productSlug:'dreamer-lavender-hoodie',size:'XL',color:'Lavender',quantity:1,amount:1299,paymentMethod:'GPay',paymentStatus:'verified',orderStatus:'shipped',txn:'52147896w',image:'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=100&q=80',date:'2024-12-16',address:'22, Anna Nagar West',city:'Chennai',state:'Tamil Nadu',trackingId:'BD321654987IN',estimatedDelivery:'Dec 21, 2024' },
  { id:'TS-82926',customer:'Priya Desai',email:'priya.d@gmail.com',phone:'+91 43210 98765',product:'Ocean Drift Oversized',productSlug:'ocean-drift-oversized',size:'M',color:'Blue',quantity:2,amount:1598,paymentMethod:'PhonePe',paymentStatus:'failed',orderStatus:'cancelled',image:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=100&q=80',date:'2024-12-14',address:'Flat 3A, Worli Sea Face',city:'Mumbai',state:'Maharashtra',estimatedDelivery:'N/A' },
  { id:'TS-82925',customer:'Karan Joshi',email:'karan.j@startup.io',phone:'+91 32109 87654',product:'Vintage Rocker Tee',productSlug:'vintage-rocker-tee',size:'L',color:'Forest Green',quantity:1,amount:999,paymentMethod:'UPI',paymentStatus:'verified',orderStatus:'delivered',txn:'41236985v',image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&q=80',date:'2024-12-08',address:'H-5, Hauz Khas Village',city:'New Delhi',state:'Delhi',trackingId:'BD654321789IN',estimatedDelivery:'Dec 14, 2024' },
  { id:'TS-82924',customer:'Meera Nair',email:'meera.n@design.studio',phone:'+91 21098 76543',product:'Abstract Dream Tee',productSlug:'abstract-dream-tee',size:'S',color:'Sand',quantity:3,amount:2697,paymentMethod:'GPay',paymentStatus:'verified',orderStatus:'processing',txn:'30125874u',image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=80',date:'2024-12-17',address:'78, MG Road',city:'Pune',state:'Maharashtra',estimatedDelivery:'Dec 24, 2024' },
];

// ─── Customers ───────────────────────────────────────────────────────────────

export const customers: Customer[] = [
  { id:'C001',name:'Rahul Sharma',email:'rahul@example.com',phone:'+91 98765 43210',totalOrders:8,totalSpent:6420,joinDate:'2024-03-12',lastOrder:'2024-12-18',status:'vip',avatar:'https://i.pravatar.cc/40?img=1',city:'Bengaluru' },
  { id:'C002',name:'Anita Rao',email:'anita.rao@mail.in',phone:'+91 87654 32109',totalOrders:3,totalSpent:2847,joinDate:'2024-06-20',lastOrder:'2024-12-17',status:'active',avatar:'https://i.pravatar.cc/40?img=5',city:'Hyderabad' },
  { id:'C003',name:'Vikram Singh',email:'vik.singh@provider.com',phone:'+91 76543 21098',totalOrders:12,totalSpent:11240,joinDate:'2023-11-05',lastOrder:'2024-12-15',status:'vip',avatar:'https://i.pravatar.cc/40?img=8',city:'Noida' },
  { id:'C004',name:'Sneha Patel',email:'sneha_p@workspace.co',phone:'+91 65432 10987',totalOrders:5,totalSpent:3975,joinDate:'2024-04-18',lastOrder:'2024-12-10',status:'active',avatar:'https://i.pravatar.cc/40?img=10',city:'Ahmedabad' },
  { id:'C005',name:'Arjun Menon',email:'arjun.m@techco.in',phone:'+91 54321 09876',totalOrders:2,totalSpent:2098,joinDate:'2024-10-30',lastOrder:'2024-12-16',status:'active',avatar:'https://i.pravatar.cc/40?img=12',city:'Chennai' },
  { id:'C006',name:'Priya Desai',email:'priya.d@gmail.com',phone:'+91 43210 98765',totalOrders:1,totalSpent:0,joinDate:'2024-12-14',lastOrder:'2024-12-14',status:'inactive',avatar:'https://i.pravatar.cc/40?img=20',city:'Mumbai' },
  { id:'C007',name:'Karan Joshi',email:'karan.j@startup.io',phone:'+91 32109 87654',totalOrders:6,totalSpent:5460,joinDate:'2024-01-22',lastOrder:'2024-12-08',status:'vip',avatar:'https://i.pravatar.cc/40?img=15',city:'New Delhi' },
  { id:'C008',name:'Meera Nair',email:'meera.n@design.studio',phone:'+91 21098 76543',totalOrders:4,totalSpent:3890,joinDate:'2024-07-09',lastOrder:'2024-12-17',status:'active',avatar:'https://i.pravatar.cc/40?img=22',city:'Pune' },
];

// ─── Inventory ────────────────────────────────────────────────────────────────

export const inventoryItems: InventoryItem[] = [
  { id:'INV001',name:'Classic Oversized Tee',sku:'CT-COT-001',category:'Oversized',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80',price:599,stock:84,sold:342,status:'in_stock',sizes:{S:12,M:28,L:24,XL:15,XXL:5},colors:['White','Black','Indigo'],lastUpdated:'2024-12-18' },
  { id:'INV002',name:'Urban Noir Minimalist',sku:'CT-UNM-002',category:'Graphic Tees',image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&q=80',price:799,stock:8,sold:128,status:'low_stock',sizes:{S:2,M:3,L:2,XL:1,XXL:0},colors:['Black','Dark Navy'],lastUpdated:'2024-12-17' },
  { id:'INV003',name:'Abstract Dream Tee',sku:'CT-ADT-003',category:'Graphic Tees',image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=80',price:899,stock:0,sold:52,status:'out_of_stock',sizes:{S:0,M:0,L:0,XL:0},colors:['Sand'],lastUpdated:'2024-12-16' },
  { id:'INV004',name:'Midnight Black Crew',sku:'CT-MBC-005',category:'Minimalist',image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=100&q=80',price:499,stock:142,sold:210,status:'in_stock',sizes:{S:20,M:42,L:38,XL:30,XXL:12},colors:['Black','Charcoal','Graphite'],lastUpdated:'2024-12-18' },
  { id:'INV005',name:'Dreamer Lavender Hoodie',sku:'CT-DLH-011',category:'Hoodies',image:'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=100&q=80',price:1299,stock:38,sold:93,status:'in_stock',sizes:{S:8,M:14,L:10,XL:5,XXL:1},colors:['Lavender','Dusty Rose','Sage'],lastUpdated:'2024-12-15' },
  { id:'INV006',name:'Vintage Rocker Tee',sku:'CT-VRT-007',category:'Graphic Tees',image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&q=80',price:999,stock:5,sold:87,status:'low_stock',sizes:{S:1,M:2,L:1,XL:1,XXL:0},colors:['Forest Green','Olive'],lastUpdated:'2024-12-14' },
];

// ─── Payments ─────────────────────────────────────────────────────────────────

export const payments: Payment[] = [
  { id:'PAY001',orderId:'TS-82931',customer:'Rahul Sharma',amount:599,method:'GPay',upiId:'rahul@okaxis',txnId:'98452100x',date:'2024-12-18 10:32 AM',status:'verified' },
  { id:'PAY002',orderId:'TS-82930',customer:'Anita Rao',amount:1598,method:'PhonePe',upiId:'anita@ybl',txnId:'Pending',date:'2024-12-17 03:15 PM',status:'pending' },
  { id:'PAY003',orderId:'TS-82929',customer:'Vikram Singh',amount:499,method:'UPI',upiId:'vik@okhdfcbank',txnId:'74521009y',date:'2024-12-15 11:47 AM',status:'verified' },
  { id:'PAY004',orderId:'TS-82928',customer:'Sneha Patel',amount:599,method:'Paytm',upiId:'sneha@paytm',txnId:'63214587z',date:'2024-12-10 02:20 PM',status:'verified' },
  { id:'PAY005',orderId:'TS-82927',customer:'Arjun Menon',amount:1299,method:'GPay',upiId:'arjun@okicici',txnId:'52147896w',date:'2024-12-16 09:05 AM',status:'verified' },
  { id:'PAY006',orderId:'TS-82926',customer:'Priya Desai',amount:1598,method:'PhonePe',upiId:'priya@ybl',txnId:'FAILED',date:'2024-12-14 05:30 PM',status:'failed' },
  { id:'PAY007',orderId:'TS-82925',customer:'Karan Joshi',amount:999,method:'UPI',upiId:'karan@okaxis',txnId:'41236985v',date:'2024-12-08 01:10 PM',status:'verified' },
  { id:'PAY008',orderId:'TS-82924',customer:'Meera Nair',amount:2697,method:'GPay',upiId:'meera@okicici',txnId:'30125874u',date:'2024-12-17 04:45 PM',status:'verified' },
];

// ─── Tracked Orders ───────────────────────────────────────────────────────────

export const trackedOrders: TrackedOrder[] = [
  {
    orderId:'TS-82931',
    product:'Classic Oversized Tee – XL / Navy',
    image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80',
    status:'pending',estimatedDelivery:'Dec 22, 2024',trackingId:'BD123456789IN',courier:'Bluedart',
    customer:'Rahul Sharma',address:'42, MG Road, Koramangala, Bengaluru – 560034',
    events: [
      { status:'Order Placed',description:'Your order has been placed successfully',location:'Online',time:'Dec 18, 10:32 AM',done:true },
      { status:'Payment Verified',description:'UPI payment verified by our team',location:'CustomTees HQ',time:'Dec 18, 11:00 AM',done:true },
      { status:'Processing',description:'Your order is being prepared for dispatch',location:'CustomTees Warehouse, Tiruppur',time:'Dec 18, 02:00 PM',done:false },
      { status:'Shipped',description:'Package handed over to courier',location:'Tiruppur, Tamil Nadu',time:'Expected Dec 19',done:false },
      { status:'Out for Delivery',description:'Package is out for delivery in your area',location:'Bengaluru Hub',time:'Expected Dec 22',done:false },
      { status:'Delivered',description:'Package delivered successfully',location:'Your Address',time:'Expected Dec 22',done:false },
    ],
  },
  {
    orderId:'TS-82929',
    product:'Midnight Black Crew – L / Black',
    image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80',
    status:'shipped',estimatedDelivery:'Dec 20, 2024',trackingId:'BD987654321IN',courier:'Bluedart',
    customer:'Vikram Singh',address:'B-204, Sector 62, Noida – 201309',
    events: [
      { status:'Order Placed',description:'Your order has been placed successfully',location:'Online',time:'Dec 15, 11:47 AM',done:true },
      { status:'Payment Verified',description:'UPI payment verified by our team',location:'CustomTees HQ',time:'Dec 15, 12:30 PM',done:true },
      { status:'Processing',description:'Order prepared and packed',location:'CustomTees Warehouse, Tiruppur',time:'Dec 15, 04:00 PM',done:true },
      { status:'Shipped',description:'Package picked up by Bluedart',location:'Tiruppur, Tamil Nadu',time:'Dec 16, 09:00 AM',done:true },
      { status:'Out for Delivery',description:'Package is out for delivery in your area',location:'Noida Hub',time:'Dec 20, 08:00 AM',done:false },
      { status:'Delivered',description:'Package delivered successfully',location:'Your Address',time:'Expected Dec 20',done:false },
    ],
  },
];

// ─── Custom Designs ───────────────────────────────────────────────────────────

export const customDesigns: CustomDesign[] = [
  { id:'CD001',name:'Classic White Canvas',category:'Oversized',basePrice:699,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',colors:['#FFFFFF','#000000','#6464f2','#e63946','#2a9d8f'],positions:['Front Center','Back Full','Left Chest','Sleeve'],popular:true,description:'Perfect blank canvas for your creative designs. 240 GSM heavyweight.' },
  { id:'CD002',name:'Premium Black Base',category:'Regular',basePrice:749,image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80',colors:['#000000','#1a1a2e','#2d2d2d'],positions:['Front Center','Back Full','Left Chest'],popular:true,description:'Bold and dramatic. Best for white or neon prints.' },
  { id:'CD003',name:'Summer Hoodie',category:'Hoodies',basePrice:1199,image:'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400&q=80',colors:['#c8b6e2','#f4a261','#a8dadc','#457b9d'],positions:['Front Chest','Back Upper','Hood','Sleeve'],popular:false,description:'Cozy custom hoodies for gifting and group orders.' },
  { id:'CD004',name:'Minimalist Polo',category:'Polo',basePrice:849,image:'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&q=80',colors:['#FFFFFF','#000000','#1d3557','#e63946'],positions:['Left Chest','Back'],popular:false,description:'Corporate and event polos with custom embroidery or print.' },
  { id:'CD005',name:'Pastel Oversized',category:'Oversized',basePrice:799,image:'https://images.unsplash.com/photo-1622445272461-c6580cab8755?w=400&q=80',colors:['#fad2e1','#bee1e6','#fde2e4','#e2ece9','#dfe7fd'],positions:['Front Center','Back Full','Left Chest'],popular:true,description:'Dreamy pastels perfect for aesthetic and trendy prints.' },
  { id:'CD006',name:'Athletic Dri-Fit',category:'Sports',basePrice:649,image:'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80',colors:['#000000','#e63946','#457b9d','#2a9d8f','#f4a261'],positions:['Front Chest','Back','Both Sleeves'],popular:false,description:'Moisture-wicking performance tees for teams and events.' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const badgeColorMap: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  best: 'bg-orange-100 text-orange-700',
  limited: 'bg-purple-100 text-purple-700',
  vintage: 'bg-amber-100 text-amber-700',
  essentials: 'bg-gray-100 text-gray-700',
  artist: 'bg-pink-100 text-pink-700',
  popular: 'bg-green-100 text-green-700',
  summer: 'bg-cyan-100 text-cyan-700',
};

export const orderStatusConfig: Record<string, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'Processing', className: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Shipped', className: 'bg-indigo-100 text-indigo-800' },
  delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800' },
};

export const paymentStatusConfig: Record<string, { label: string; className: string }> = {
  verified: { label: '● Verified', className: 'bg-green-100 text-green-700' },
  awaiting: { label: '● Awaiting', className: 'bg-orange-100 text-orange-700' },
  failed: { label: '● Failed', className: 'bg-red-100 text-red-700' },
  pending: { label: '● Pending', className: 'bg-yellow-100 text-yellow-700' },
  refunded: { label: '● Refunded', className: 'bg-gray-100 text-gray-700' },
};
