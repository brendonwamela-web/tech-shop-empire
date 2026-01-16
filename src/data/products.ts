import { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Laptops',
    slug: 'laptops',
    icon: 'Laptop',
    description: 'High-performance laptops for work and gaming'
  },
  {
    id: '2', 
    name: 'Smartphones',
    slug: 'smartphones',
    icon: 'Smartphone',
    description: 'Latest smartphones with cutting-edge technology'
  },
  {
    id: '3',
    name: 'Accessories',
    slug: 'accessories',
    icon: 'Headphones',
    description: 'Tech accessories to enhance your devices'
  },
  {
    id: '4',
    name: 'PC Components',
    slug: 'pc-components',
    icon: 'Cpu',
    description: 'Build your dream PC with premium components'
  }
];

export const products: Product[] = [
  // Laptops
  {
    id: '1',
    name: 'RAMTECH UltraBook Pro 15',
    category: 'laptops',
    description: 'Premium ultrabook with Intel i7 processor, 16GB RAM, and 512GB SSD. Perfect for professionals and content creators.',
    price: 1299.99,
    originalPrice: 1499.99,
    stock: 25,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Processor': 'Intel Core i7-12700H',
      'RAM': '16GB DDR5',
      'Storage': '512GB NVMe SSD',
      'Display': '15.6" 4K OLED',
      'Graphics': 'Intel Iris Xe',
      'Battery Life': 'Up to 12 hours',
      'Weight': '3.2 lbs'
    },
    rating: 4.8,
    reviews: 142,
    featured: true,
    onSale: true
  },
  {
    id: '2',
    name: 'RAMTECH Gaming Beast X1',
    category: 'laptops',
    description: 'High-performance gaming laptop with RTX 4070, 32GB RAM, and RGB keyboard for the ultimate gaming experience.',
    price: 2299.99,
    stock: 18,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Processor': 'Intel Core i9-13900HX',
      'RAM': '32GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Display': '17.3" 144Hz QHD',
      'Graphics': 'NVIDIA RTX 4070',
      'Cooling': 'Dual-fan with liquid cooling',
      'Weight': '5.8 lbs'
    },
    rating: 4.9,
    reviews: 89,
    featured: true
  },
  {
    id: '3',
    name: 'RAMTECH SlimBook Air',
    category: 'laptops',
    description: 'Ultra-portable laptop perfect for students and professionals on the go. Lightweight with all-day battery life.',
    price: 899.99,
    stock: 42,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Processor': 'Intel Core i5-1240P',
      'RAM': '8GB LPDDR5',
      'Storage': '256GB NVMe SSD',
      'Display': '13.3" Full HD IPS',
      'Graphics': 'Intel Iris Xe',
      'Battery Life': 'Up to 15 hours',
      'Weight': '2.1 lbs'
    },
    rating: 4.6,
    reviews: 267
  },

  // Smartphones
  {
    id: '4',
    name: 'RAMTECH Quantum Pro Max',
    category: 'smartphones',
    description: 'Flagship smartphone with AI-powered camera system, 120Hz display, and lightning-fast 5G connectivity.',
    price: 1199.99,
    originalPrice: 1299.99,
    stock: 33,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Display': '6.7" Super AMOLED 120Hz',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB',
      'Camera': '108MP Triple Camera',
      'Battery': '5000mAh with 65W charging',
      '5G': 'Yes'
    },
    rating: 4.7,
    reviews: 324,
    featured: true,
    onSale: true
  },
  {
    id: '5',
    name: 'RAMTECH Compact 5G',
    category: 'smartphones',
    description: 'Compact yet powerful smartphone with flagship features in a pocket-friendly size.',
    price: 699.99,
    stock: 56,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Display': '5.8" OLED 90Hz',
      'Processor': 'Snapdragon 7+ Gen 2',
      'RAM': '8GB',
      'Storage': '128GB',
      'Camera': '64MP Dual Camera',
      'Battery': '4200mAh with 33W charging',
      '5G': 'Yes'
    },
    rating: 4.5,
    reviews: 189
  },

  // PC Components
  {
    id: '6',
    name: 'RAMTECH RTX 4080 SUPER Graphics Card',
    category: 'pc-components',
    description: 'High-end graphics card for 4K gaming and content creation with ray tracing and DLSS 3.0 support.',
    price: 1199.99,
    stock: 12,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'GPU': 'NVIDIA GeForce RTX 4080 SUPER',
      'VRAM': '16GB GDDR6X',
      'Base Clock': '2205 MHz',
      'Boost Clock': '2550 MHz',
      'Memory Speed': '22.4 Gbps',
      'Power Requirement': '320W',
      'Connectors': '3x DisplayPort 1.4a, 1x HDMI 2.1'
    },
    rating: 4.9,
    reviews: 67,
    featured: true
  },
  {
    id: '7',
    name: 'RAMTECH Quantum CPU i9-14900K',
    category: 'pc-components',
    description: 'Latest generation processor with 24 cores for ultimate performance in gaming and productivity.',
    price: 589.99,
    stock: 28,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Cores': '24 (8P + 16E)',
      'Threads': '32',
      'Base Clock': '3.2 GHz',
      'Max Boost': '6.0 GHz',
      'Cache': '36MB Intel Smart Cache',
      'TDP': '125W',
      'Socket': 'LGA1700'
    },
    rating: 4.8,
    reviews: 94
  },

  // Accessories
  {
    id: '8',
    name: 'RAMTECH Wireless Pro Headphones',
    category: 'accessories',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    price: 299.99,
    originalPrice: 399.99,
    stock: 67,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Driver Size': '40mm Dynamic',
      'Frequency Response': '20Hz - 20kHz',
      'Battery Life': '30 hours (ANC on)',
      'Charging': 'USB-C, 15min = 3hrs playback',
      'Connectivity': 'Bluetooth 5.3, 3.5mm',
      'Weight': '250g',
      'Features': 'ANC, Transparency Mode, Touch Controls'
    },
    rating: 4.6,
    reviews: 453,
    onSale: true
  },
  {
    id: '9',
    name: 'RAMTECH Mechanical Gaming Keyboard',
    category: 'accessories',
    description: 'RGB mechanical keyboard with hot-swappable switches and premium aluminum build.',
    price: 179.99,
    stock: 34,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Switch Type': 'Hot-swappable Red/Blue/Brown',
      'Layout': 'Full-size (104 keys)',
      'Backlighting': 'Per-key RGB',
      'Build': 'Aluminum top plate',
      'Connection': 'USB-C detachable cable',
      'Features': 'N-key rollover, 1000Hz polling',
      'Software': 'RAMTECH Control Center'
    },
    rating: 4.7,
    reviews: 178
  },
  {
    id: '10',
    name: 'RAMTECH 4K Webcam Pro',
    category: 'accessories',
    description: 'Professional 4K webcam with auto-focus and built-in noise-canceling microphone.',
    price: 149.99,
    stock: 45,
    images: ['/placeholder.svg', '/placeholder.svg'],
    specifications: {
      'Resolution': '4K @ 30fps, 1080p @ 60fps',
      'Field of View': '90° diagonal',
      'Focus': 'Auto-focus',
      'Microphone': 'Dual stereo with noise cancellation',
      'Connectivity': 'USB 3.0',
      'Compatibility': 'Windows, macOS, Linux',
      'Mount': 'Universal clip + tripod thread'
    },
    rating: 4.5,
    reviews: 223
  }
];

export const featuredProducts = products.filter(product => product.featured);
export const saleProducts = products.filter(product => product.onSale);