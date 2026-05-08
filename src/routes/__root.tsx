import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'THREAD — Premium Clothing' },
      { name: 'description', content: 'Premium clothing designed for those who live at the intersection of comfort and style.' },
    ],
  }),
  shellComponent: RootDocument,
})

function Header() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#fff', borderBottom: '1px solid #e5e5e5' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-bold tracking-widest text-black" style={{ textDecoration: 'none' }}>
          THREAD
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-xs font-semibold tracking-widest uppercase text-gray-600 hover:text-black transition-colors"
            style={{ textDecoration: 'none' }}
          >
            Shop
          </Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer style={{ backgroundColor: '#0a0a0a', color: '#fff', marginTop: '6rem' }}>
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="font-display text-2xl font-bold tracking-widest mb-4">THREAD</div>
          <p style={{ color: '#9ca3af', fontSize: '0.875rem', lineHeight: '1.6' }}>
            Premium clothing crafted for the modern individual. Quality over quantity — always.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#fff' }}>Shop</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.875rem' }}>All Products</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#fff' }}>Support</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.875rem' }}>Sizing Guide</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.875rem' }}>Returns &amp; Exchanges</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.875rem' }}>Shipping Info</a></li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1f2937' }}>
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ color: '#6b7280', fontSize: '0.75rem' }}>
          <span>© {new Date().getFullYear()} THREAD. All rights reserved.</span>
          <span style={{ letterSpacing: '0.1em' }}>MADE WITH INTENTION</span>
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body style={{ backgroundColor: '#fafafa' }}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
