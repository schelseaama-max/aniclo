import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1.5rem' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '2rem' }}>
        <Link
          to="/"
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#6b7280',
            textDecoration: 'none',
          }}
        >
          ← Back to Shop
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        {/* Image */}
        <div
          style={{
            backgroundColor: '#f3f4f6',
            overflow: 'hidden',
            aspectRatio: '3/4',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Details */}
        <div style={{ paddingTop: '1rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '0.75rem',
            }}
          >
            {product.category}
          </span>
          <h1
            className="font-display"
            style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.2, margin: '0 0 1rem 0' }}
          >
            {product.name}
          </h1>
          <div
            style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#0a0a0a' }}
          >
            ${product.price}
          </div>

          {/* Sizes */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '0.5rem' }}>
              Available Sizes
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {product.sizes.map((size) => (
                <span
                  key={size}
                  style={{
                    padding: '0.4rem 0.75rem',
                    border: '1px solid #d1d5db',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    color: '#374151',
                  }}
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '0.5rem' }}>
              Colors
            </p>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{product.colors.join(' · ')}</p>
          </div>

          {/* Description */}
          <p style={{ fontSize: '0.925rem', color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem' }}>
            {product.description}
          </p>

          {/* Buy CTA */}
          <BuyButton productId={product.id} large />

          {/* Trust Signals */}
          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid #e5e5e5',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {['Free shipping on orders over $100', 'Easy 30-day returns', 'Secure checkout via Stripe'].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#6b7280' }}>
                <span style={{ color: '#c9a96e', fontWeight: 700 }}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
