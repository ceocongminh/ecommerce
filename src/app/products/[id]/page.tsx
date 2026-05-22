import { notFound } from 'next/navigation';
import { products } from '@/lib/mockData';
import Link from 'next/link';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = products.find(p => p.slug === resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container section">
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/categories" className="link-underline text-muted" style={{ fontSize: '0.9rem' }}>
          &larr; Back to Shop
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        <div className="img-wrapper" style={{ aspectRatio: '4/5' }}>
          <img src={product.image} alt={product.name} />
        </div>
        
        <div style={{ position: 'sticky', top: '4rem' }}>
          <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '2rem' }}>${product.price}</p>
          
          <p className="text-muted" style={{ lineHeight: 1.8, marginBottom: '3rem' }}>
            {product.description}
          </p>

          <button className="btn-primary" style={{ width: '100%', padding: '1.25rem' }}>
            Add to Cart
          </button>
          
          <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
            <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Details</h3>
            <ul className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 2 }}>
              <li>Premium materials</li>
              <li>Minimalist aesthetic</li>
              <li>Designed for everyday use</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
