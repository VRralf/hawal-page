export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro 15"',
    description: 'Potente laptop para profesionales con procesador de última generación',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop',
    category: 'Electrónica',
    inStock: true,
  },
  {
    id: 2,
    name: 'Auriculares Wireless',
    description: 'Auriculares inalámbricos con cancelación de ruido activa',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'Audio',
    inStock: true,
  },
  {
    id: 3,
    name: 'Smartwatch Sport',
    description: 'Reloj inteligente con monitor de salud y GPS integrado',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'Wearables',
    inStock: true,
  },
  {
    id: 4,
    name: 'Cámara Digital 4K',
    description: 'Cámara profesional con video 4K y estabilización avanzada',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop',
    category: 'Fotografía',
    inStock: false,
  },
  {
    id: 5,
    name: 'Tablet 10"',
    description: 'Tablet ligera con pantalla HD y batería de larga duración',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop',
    category: 'Electrónica',
    inStock: true,
  },
  {
    id: 6,
    name: 'Teclado Mecánico RGB',
    description: 'Teclado gaming con switches mecánicos y retroiluminación RGB',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
    category: 'Gaming',
    inStock: true,
  },
];
