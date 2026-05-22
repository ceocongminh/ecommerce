import Link from 'next/link';

export default function Header() {
  return (
    <header style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.03em' }}>
          MINIMAL.
        </Link>
        <nav>
          <ul style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem' }}>
            <li><Link href="/categories" className="link-underline">Shop</Link></li>
            <li><Link href="/orders" className="link-underline">Orders</Link></li>
            <li><Link href="/cart" className="link-underline">Cart (0)</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
