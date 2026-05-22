export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  categoryId: string;
  image: string;
  isFeatured: boolean;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
};

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'Sofas',
    slug: 'sofas',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'c2',
    name: 'Chairs',
    slug: 'chairs',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'c3',
    name: 'Tables',
    slug: 'tables',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'c4',
    name: 'Lighting',
    slug: 'lighting',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1200'
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'The Minimalist Sofa',
    slug: 'the-minimalist-sofa',
    price: 1299,
    description: 'A perfect blend of comfort and clean lines. This sofa is designed to be the centerpiece of any modern living room.',
    categoryId: 'c1',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true,
  },
  {
    id: 'p2',
    name: 'Ethereal Lounge Chair',
    slug: 'ethereal-lounge-chair',
    price: 499,
    description: 'Minimal design meets maximum comfort. Crafted with premium materials for a lasting impression.',
    categoryId: 'c2',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true,
  },
  {
    id: 'p3',
    name: 'Onyx Coffee Table',
    slug: 'onyx-coffee-table',
    price: 850,
    description: 'Sleek, black, and completely minimal. The Onyx coffee table brings an architectural feel to your space.',
    categoryId: 'c3',
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=1200',
    isFeatured: false,
  },
  {
    id: 'p4',
    name: 'Halo Pendant Light',
    slug: 'halo-pendant-light',
    price: 320,
    description: 'Illuminate your home with this stunningly simple circular pendant light.',
    categoryId: 'c4',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true,
  },
  {
    id: 'p5',
    name: 'Velvet Accent Chair',
    slug: 'velvet-accent-chair',
    price: 550,
    description: 'Add a touch of subtle luxury with our Velvet Accent Chair, designed with sleek metallic legs.',
    categoryId: 'c2',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1200',
    isFeatured: false,
  },
  {
    id: 'p6',
    name: 'Marble Dining Table',
    slug: 'marble-dining-table',
    price: 2100,
    description: 'A masterpiece of dining tables. Solid marble top with a sturdy yet delicate minimalist base.',
    categoryId: 'c3',
    image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&q=80&w=1200',
    isFeatured: false,
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    date: '2023-10-15T10:30:00Z',
    total: 1798,
    status: 'Delivered',
    items: [
      { productId: 'p1', quantity: 1, price: 1299 },
      { productId: 'p2', quantity: 1, price: 499 }
    ]
  },
  {
    id: 'ORD-002',
    date: '2023-11-02T14:20:00Z',
    total: 320,
    status: 'Processing',
    items: [
      { productId: 'p4', quantity: 1, price: 320 }
    ]
  }
];
