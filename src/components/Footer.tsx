export default function Footer() {
  return (
    <footer style={{ padding: '4rem 0', marginTop: 'auto', borderTop: '1px solid var(--border)', color: 'var(--muted)', fontSize: '0.85rem' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p>&copy; {new Date().getFullYear()} Minimal. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" className="link-underline">Instagram</a>
          <a href="#" className="link-underline">Twitter</a>
          <a href="#" className="link-underline">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}
