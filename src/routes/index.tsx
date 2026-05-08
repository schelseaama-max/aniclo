import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Outerwear']

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        backgroundColor: '#f3f4f6',
        color: '#374151',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
      }}
    >
      {category}
    </span>
  )
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' as const }}>
      <Link
        to="/products/$productId"
        params={{ productId: product.id.toString() }}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <div
          style={{
            position: 'relative' as const,
            overflow: 'hidden',
            backgroundColor: '#f3f4f6',
            aspectRatio: '3/4',
            marginBottom: '1rem',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover' as const,
              transition: 'transform 0.4s ease',
              display: 'block',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }}
          />
          <div style={{ position: 'absolute' as const, top: '1rem', left: '1rem' }}>
            <CategoryBadge category={product.category} />
          </div>
        </div>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.25rem 0' }}>{product.name}</h3>
        <p style={{ fontSize: '0.8rem', color: '#6b7280', margin: '0 0 0.5rem 0' }}>{product.shortDescription}</p>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem' }}>
        <span style={{ fontWeight: 700, fontSize: '1rem' }}>${product.price}</span>
        <BuyButton productId={product.id} />
      </div>
    </div>
  )
}

function ProductsIndex() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
          color: '#fff',
          padding: '8rem 1.5rem',
          textAlign: 'center' as const,
        }}
      >
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.3em',
              textTransform: 'uppercase' as const,
              color: '#c9a96e',
              marginBottom: '1.5rem',
            }}
          >
            New Collection — 2025
          </p>
          <h1
            className="font-display"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 700, lineHeight: 1.1, margin: '0 0 1.5rem 0' }}
          >
            Wear What You Mean
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#d1d5db', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Premium essentials built for the way you actually live — thoughtfully made, built to last.
          </p>
          <a
            href="#collection"
            className="btn-primary"
            style={{ display: 'inline-block', textDecoration: 'none' }}
          >
            Shop the Collection
          </a>
        </div>
      </section>

      {/* Category Filters */}
      <section style={{ borderBottom: '1px solid #e5e5e5', backgroundColor: '#fff' }}>
        <div
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            gap: '0.75rem',
            overflowX: 'auto' as const,
          }}
        >
          {CATEGORIES.map((cat) => (
            <span
              key={cat}
              style={{
                padding: '0.4rem 1.25rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                border: '1.5px solid #0a0a0a',
                cursor: 'pointer',
                whiteSpace: 'nowrap' as const,
                backgroundColor: cat === 'All' ? '#0a0a0a' : 'transparent',
                color: cat === 'All' ? '#fff' : '#0a0a0a',
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection" style={{ maxWidth: '80rem', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '3rem 2rem',
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Statement */}
      <section
        style={{
          backgroundColor: '#fff',
          borderTop: '1px solid #e5e5e5',
          borderBottom: '1px solid #e5e5e5',
          padding: '6rem 1.5rem',
          textAlign: 'center' as const,
        }}
      >
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.3em',
              textTransform: 'uppercase' as const,
              color: '#c9a96e',
              marginBottom: '1.5rem',
            }}
          >
            Our Philosophy
          </p>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.2, margin: '0 0 1.5rem 0' }}
          >
            Less, but better.
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b7280', lineHeight: 1.8 }}>
            We believe your wardrobe should be a collection of pieces you love — not a sea of things you tolerate.
            Every THREAD item is designed with intention, made from quality materials, and built to outlast trends.
          </p>
        </div>
      </section>
    </div>
  )
}
