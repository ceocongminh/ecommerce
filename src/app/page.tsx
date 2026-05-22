import Link from 'next/link';
import { products, categories } from '@/lib/mockData';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div>
      {/* Hero Section */}
      <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', backgroundColor: 'var(--accent)', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '600px' }} className="fade-in-up">
            <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>Simplicity is the ultimate sophistication.</h1>
            <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
              Discover our curated collection of premium minimalist furniture designed to elevate your living space.
            </p>
            <Link href="/categories" className="btn-primary">
              Shop Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Featured Pieces</h2>
          <Link href="/categories" className="link-underline">View All</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <h2 className="heading-lg" style={{ marginBottom: '4rem' }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {categories.map(category => (
            <Link key={category.id} href={`/categories`} style={{ position: 'relative', height: '400px', display: 'block', overflow: 'hidden' }} className="img-wrapper">
              <img src={category.image} alt={category.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ color: 'white', fontSize: '2rem', fontWeight: 500, letterSpacing: '0.05em' }}>{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
