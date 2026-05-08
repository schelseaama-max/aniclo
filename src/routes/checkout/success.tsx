import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px' }}>
        <div
          style={{
            width: '5rem',
            height: '5rem',
            borderRadius: '50%',
            backgroundColor: '#f0fdf4',
            border: '2px solid #86efac',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
            fontSize: '2rem',
          }}
        >
          ✓
        </div>
        <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
          Order Confirmed
        </h1>
        <p style={{ color: '#6b7280', lineHeight: 1.7, marginBottom: '2rem' }}>
          Thank you for your purchase. Your order is confirmed and will be on its way soon. Check your email for details.
        </p>
        <Link
          to="/"
          className="btn-primary"
          style={{ display: 'inline-block', textDecoration: 'none' }}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
