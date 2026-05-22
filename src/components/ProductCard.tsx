import Link from 'next/link';
import { Product } from '@/lib/mockData';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} style={{ display: 'block' }} className="fade-in-up">
      <div className="img-wrapper" style={{ aspectRatio: '3/4', marginBottom: '1.5rem' }}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{product.name}</h3>
        </div>
        <span style={{ fontWeight: 500 }}>${product.price}</span>
      </div>
    </Link>
  );
}
