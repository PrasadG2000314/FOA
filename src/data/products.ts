export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  category: 'tees' | 'denim' | 'bags' | 'accessories' | 'footwear' | 'hoodies' | 'shorts' | 'womens';
  collection: string[];
  description: string;
  reviews: number;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
  isBestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Graphic Printed Tee - Abstract',
    slug: 'graphic-printed-tee-abstract',
    price: 3450,
    images: ['/images/product-tee-1.png', '/images/product-tee-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#ffffff' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'tees',
    collection: ['mens', 'new-arrivals', 'printed-tees'],
    description: 'Premium heavyweight cotton graphic tee featuring an exclusive abstract art print. Oversized fit with ribbed crew neck and dropped shoulders for maximum comfort and style.',
    reviews: 12,
    rating: 4.8,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Street Art Graphic Tee',
    slug: 'street-art-graphic-tee',
    price: 3250,
    originalPrice: 3950,
    images: ['/images/product-tee-2.png', '/images/product-tee-2.png'],
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'tees',
    collection: ['mens', 'printed-tees', 'sale'],
    description: 'Bold street art inspired graphic tee with vibrant front print. Made from 100% organic cotton with a relaxed oversized fit.',
    reviews: 8,
    rating: 4.5,
    isSale: true,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Wide Leg Denim - Light Wash',
    slug: 'wide-leg-denim-light-wash',
    price: 5950,
    images: ['/images/product-denim-1.png', '/images/product-denim-1.png'],
    colors: [
      { name: 'Light Blue', hex: '#8fb4d9' },
      { name: 'Medium Blue', hex: '#5b89b3' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    category: 'denim',
    collection: ['mens', 'new-arrivals'],
    description: 'Premium wide leg denim jeans in a light wash finish. Features a relaxed fit through the hip and thigh with a wide leg opening. Made from heavyweight 14oz selvedge denim.',
    reviews: 15,
    rating: 4.9,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: '4',
    name: 'Slim Fit Denim - Washed Black',
    slug: 'slim-fit-denim-washed-black',
    price: 5450,
    images: ['/images/product-denim-2.png', '/images/product-denim-2.png'],
    colors: [
      { name: 'Washed Black', hex: '#2d2d2d' },
      { name: 'Raw Black', hex: '#1a1a1a' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    category: 'denim',
    collection: ['mens'],
    description: 'Classic slim fit denim in a washed black finish. Comfortable stretch denim with a modern tapered leg. Perfect for everyday wear.',
    reviews: 22,
    rating: 4.7,
    isBestSeller: true,
  },
  {
    id: '5',
    name: 'Crossbody Bag 2.0',
    slug: 'crossbody-bag-2-0',
    price: 2450,
    images: ['/images/product-bag-1.png', '/images/product-bag-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Brown', hex: '#8B6914' },
      { name: 'Navy', hex: '#2c3e50' },
    ],
    sizes: ['ONE SIZE'],
    category: 'bags',
    collection: ['mens', 'womens', 'accessories'],
    description: 'Premium vegan leather crossbody bag with adjustable strap. Features multiple compartments, magnetic closure, and water-resistant lining. Perfect for everyday carry.',
    reviews: 8,
    rating: 5.0,
    isBestSeller: true,
  },
  {
    id: '6',
    name: 'Essential Heavyweight Hoodie',
    slug: 'essential-heavyweight-hoodie',
    price: 6950,
    images: ['/images/product-hoodie-1.png', '/images/product-hoodie-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Gray', hex: '#808080' },
      { name: 'Navy', hex: '#2c3e50' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'hoodies',
    collection: ['mens', 'new-arrivals'],
    description: 'Premium 450gsm heavyweight French terry hoodie with kangaroo pocket and adjustable drawcord hood. Double-stitched seams for durability. Relaxed oversized fit.',
    reviews: 31,
    rating: 4.9,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: '7',
    name: 'Athletic Mesh Shorts',
    slug: 'athletic-mesh-shorts',
    price: 2950,
    images: ['/images/product-shorts-1.png', '/images/product-shorts-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Gray', hex: '#808080' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'shorts',
    collection: ['mens'],
    description: 'Lightweight athletic mesh shorts with elastic waistband and internal drawcord. Features side pockets and breathable mesh fabric for maximum comfort during workouts.',
    reviews: 6,
    rating: 4.3,
  },
  {
    id: '8',
    name: 'F.O.A Snapback Cap',
    slug: 'foa-snapback-cap',
    price: 1950,
    images: ['/images/product-cap-1.png', '/images/product-cap-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#ffffff' },
    ],
    sizes: ['ONE SIZE'],
    category: 'accessories',
    collection: ['mens', 'womens', 'accessories'],
    description: 'Structured 6-panel snapback cap with embroidered F.O.A logo on front. Adjustable snap closure for a perfect fit. Premium cotton twill construction.',
    reviews: 14,
    rating: 4.6,
    isBestSeller: true,
  },
  {
    id: '9',
    name: 'F.O.A HydroJug 1L',
    slug: 'foa-hydrojug-1l',
    price: 4500,
    images: ['/images/product-bottle-1.png', '/images/product-bottle-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#ffffff' },
    ],
    sizes: ['ONE SIZE'],
    category: 'accessories',
    collection: ['accessories'],
    description: 'Premium 1L stainless steel water bottle with double-wall vacuum insulation. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free with leak-proof lid.',
    reviews: 19,
    rating: 4.8,
  },
  {
    id: '10',
    name: 'F.O.A Tote Bag',
    slug: 'foa-tote-bag',
    price: 2500,
    images: ['/images/product-tote-1.png', '/images/product-tote-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
    ],
    sizes: ['ONE SIZE'],
    category: 'bags',
    collection: ['mens', 'womens', 'accessories'],
    description: 'Durable canvas tote bag with reinforced handles and interior pocket. Features subtle embroidered F.O.A logo. Perfect for daily errands or gym visits.',
    reviews: 5,
    rating: 4.4,
  },
  {
    id: '11',
    name: 'Essential Crop Tee',
    slug: 'essential-crop-tee',
    price: 2950,
    originalPrice: 3450,
    images: ['/images/product-womens-tee-1.png', '/images/product-womens-tee-1.png'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#ffffff' },
      { name: 'Sage', hex: '#9CAF88' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    category: 'womens',
    collection: ['womens', 'sale'],
    description: 'Fitted crop tee with minimal logo detailing. Made from soft premium cotton blend with a flattering relaxed fit. Perfect layering piece for any outfit.',
    reviews: 17,
    rating: 4.7,
    isSale: true,
  },
  {
    id: '12',
    name: 'Oversized Comfort Hoodie',
    slug: 'oversized-comfort-hoodie',
    price: 6450,
    images: ['/images/product-womens-hoodie-1.png', '/images/product-womens-hoodie-1.png'],
    colors: [
      { name: 'Cream', hex: '#F5F0E1' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Dusty Pink', hex: '#D4A5A5' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'womens',
    collection: ['womens', 'new-arrivals'],
    description: 'Ultra-soft oversized hoodie in a premium fleece blend. Features dropped shoulders, kangaroo pocket, and an extra-long fit for maximum comfort and style.',
    reviews: 24,
    rating: 4.9,
    isNew: true,
  },
  {
    id: '13',
    name: 'Classic Low-Top Sneakers',
    slug: 'classic-low-top-sneakers',
    price: 8950,
    images: ['/images/product-sneakers-1.png', '/images/product-sneakers-1.png'],
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    category: 'footwear',
    collection: ['mens', 'womens', 'footwear'],
    description: 'Clean minimal low-top sneakers in premium leather. Features cushioned insole, rubber outsole, and subtle branding. Versatile enough for any outfit.',
    reviews: 9,
    rating: 4.5,
    isNew: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter((p) => p.collection.includes(collection));
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.isSale);
}
