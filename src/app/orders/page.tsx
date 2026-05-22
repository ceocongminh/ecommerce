import { mockOrders, products } from '@/lib/mockData';
import Link from 'next/link';

export default function OrdersPage() {
  return (
    <div className="container section">
      <h1 className="heading-lg" style={{ marginBottom: '3rem' }}>Order History</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {mockOrders.map(order => (
          <div key={order.id} style={{ border: '1px solid var(--border)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>Order Number</p>
                <p style={{ fontWeight: 500 }}>{order.id}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>Date</p>
                <p style={{ fontWeight: 500 }}>{new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>Total Amount</p>
                <p style={{ fontWeight: 500 }}>${order.total}</p>
              </div>
              <div>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '0.25rem 0.75rem', 
                  backgroundColor: order.status === 'Delivered' ? '#e6f4ea' : 'var(--accent)',
                  color: order.status === 'Delivered' ? '#137333' : 'inherit',
                  fontSize: '0.85rem',
                  borderRadius: '2rem'
                }}>
                  {order.status}
                </span>
              </div>
            </div>
            
            <div>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {order.items.map((item, idx) => {
                  const product = products.find(p => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="img-wrapper" style={{ width: '60px', height: '80px' }}>
                         <img src={product.image} alt={product.name} />
                      </div>
                      <div>
                        <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>{product.name}</p>
                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>Qty: {item.quantity}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
