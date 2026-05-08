import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div
          style={{
            width: '5rem',
            height: '5rem',
            borderRadius: '50%',
            backgroundColor: '#fef2f2',
            border: '2px solid #fca5a5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
            fontSize: '2rem',
          }}
        >
          ✕
        </div>
        <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
          Checkout Cancelled
        </h1>
        <p style={{ color: '#6b7280', lineHeight: 1.7, marginBottom: '2rem' }}>
          Your payment was cancelled and no charges were made. Your cart is still waiting for you.
        </p>
        <Link
          to="/"
          className="btn-primary"
          style={{ display: 'inline-block', textDecoration: 'none' }}
        >
          Back to Shop
        </Link>
      </div>
    </div>
  )
}
