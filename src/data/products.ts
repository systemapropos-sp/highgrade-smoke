import type { Product } from '@/types';
export const products: Product[] = [
  { id: 'v1', name: 'Vela Pro Disposable', price: 24.99, image: '/images/vape-01.jpg', category: 'disposables', description: '5000 puffs, mesh coil, USB-C rechargeable. Smooth draw with intense flavor.', nicotine: '5%', flavor: 'Mixed Berry', rating: 4.8, reviews: 342, badges: ['Bestseller'] },
  { id: 'v2', name: 'Titan 85W Box Mod', price: 89.99, image: '/images/vape-02.jpg', category: 'mods', description: 'Full temp control, OLED, dual 18650, up to 85W output.', nicotine: 'N/A', flavor: 'N/A', rating: 4.7, reviews: 189, badges: ['Top Rated'] },
  { id: 'v3', name: 'Cloud Chaser E-Liquid Pack', price: 49.99, image: '/images/vape-03.jpg', category: 'e-liquids', description: '5 premium flavors, 60ml, 70/30 VG/PG. Made in USA.', nicotine: '0-6mg', flavor: 'Variety', rating: 4.9, reviews: 521, badges: ['Bestseller', 'New'] },
  { id: 'v4', name: 'Aurora Pod System', price: 39.99, image: '/images/vape-04.jpg', category: 'pods', description: 'Refillable 2ml pods, draw-activated, ultra compact.', nicotine: 'N/A', flavor: 'N/A', rating: 4.6, reviews: 267 },
  { id: 'v5', name: 'Nebula Glass Recycler', price: 129.99, image: '/images/vape-05.jpg', category: 'glass', description: 'Borosilicate glass recycler with percolator, 14mm joint.', nicotine: 'N/A', flavor: 'N/A', rating: 4.9, reviews: 98, badges: ['Premium'] },
  { id: 'v6', name: 'Zen CBD Wellness Set', price: 64.99, image: '/images/vape-06.jpg', category: 'cbd', description: 'Full-spectrum CBD oil, gummies, topical. 1000mg total.', nicotine: '0%', flavor: 'Natural', rating: 4.7, reviews: 412, badges: ['Bestseller'] },
  { id: 'v7', name: 'Essential Accessory Kit', price: 34.99, image: '/images/vape-07.jpg', category: 'accessories', description: 'Grinder, jar, dab tool, rolling tray. All-in-one kit.', nicotine: 'N/A', flavor: 'N/A', rating: 4.5, reviews: 156 },
  { id: 'v8', name: 'Nova Disposable X', price: 19.99, originalPrice: 29.99, image: '/images/vape-01.jpg', category: 'disposables', description: '3500 puffs, adjustable airflow, 12 flavors. Compact.', nicotine: '2-5%', flavor: 'Mango Ice', rating: 4.4, reviews: 203, badges: ['Sale'] },
  { id: 'v9', name: 'Elite 200W Mod Kit', price: 119.99, image: '/images/vape-02.jpg', category: 'mods', description: '200W, color touchscreen, custom curves, sub-ohm tank.', nicotine: 'N/A', flavor: 'N/A', rating: 4.8, reviews: 134, badges: ['New'] },
  { id: 'v10', name: 'Frost Menthol E-Liquid', price: 14.99, image: '/images/vape-03.jpg', category: 'e-liquids', description: 'Intense menthol blast, icy finish. 60ml bottle.', nicotine: '0-12mg', flavor: 'Menthol', rating: 4.6, reviews: 378 },
  { id: 'v11', name: 'Mini Pod Pro', price: 29.99, image: '/images/vape-04.jpg', category: 'pods', description: 'Ultra-portable, 1.2ml pods, Type-C. Great for beginners.', nicotine: 'N/A', flavor: 'N/A', rating: 4.3, reviews: 89 },
  { id: 'v12', name: 'Phoenix Beaker Bong', price: 79.99, image: '/images/vape-05.jpg', category: 'glass', description: 'Classic beaker, 12in tall, ice pinch. Thick borosilicate.', nicotine: 'N/A', flavor: 'N/A', rating: 4.7, reviews: 245, badges: ['Popular'] },
  { id: 'v13', name: 'CBD Relief Gummies', price: 29.99, image: '/images/vape-06.jpg', category: 'cbd', description: 'Vegan CBD gummies, 25mg each, 30 count. THC-free.', nicotine: '0%', flavor: 'Fruit Mix', rating: 4.5, reviews: 567 },
  { id: 'v14', name: 'Precision Scale & Kit', price: 24.99, image: '/images/vape-07.jpg', category: 'accessories', description: 'Digital scale 0.01g, storage containers, cleaning tools.', nicotine: 'N/A', flavor: 'N/A', rating: 4.4, reviews: 112 },
];
export const categories = [
  { id: 'all', name: 'All' }, { id: 'disposables', name: 'Disposables' },
  { id: 'mods', name: 'Mods' }, { id: 'e-liquids', name: 'E-Liquids' },
  { id: 'pods', name: 'Pods' }, { id: 'glass', name: 'Glass' },
  { id: 'cbd', name: 'CBD' }, { id: 'accessories', name: 'Gear' },
];
export function getProductById(id: string): Product | undefined { return products.find(p => p.id === id); }
