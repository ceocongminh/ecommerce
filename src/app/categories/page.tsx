import { products } from '@/lib/mockData';
import ProductCard from '@/components/ProductCard';

export default function CategoriesPage() {
  return (
    <div className="container section">
      <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>The Collection</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Explore our complete range of premium minimalist furniture, thoughtfully designed to bring elegance and functionality to your everyday life.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
