import { products } from '@/lib/mockData';
import Link from 'next/link';

export default function CartPage() {
  // Mock cart items for demonstration
  const cartItems = [
    { product: products[0], quantity: 1 },
    { product: products[1], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="container section">
      <h1 className="heading-lg" style={{ marginBottom: '3rem' }}>Your Cart</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem', alignItems: 'start' }}>
        {/* Cart Items */}
        <div>
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
              <div className="img-wrapper" style={{ width: '120px', height: '160px', flexShrink: 0 }}>
                <img src={item.product.image} alt={item.product.name} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.product.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>Qty: {item.quantity}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button className="text-muted link-underline" style={{ fontSize: '0.9rem' }}>Remove</button>
                  <span style={{ fontWeight: 500 }}>${item.product.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ backgroundColor: 'var(--accent)', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: 500 }}>Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="text-muted">Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="text-muted">Shipping</span>
            <span>Complimentary</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', fontSize: '1.25rem', fontWeight: 500 }}>
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '2rem', padding: '1rem' }}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
