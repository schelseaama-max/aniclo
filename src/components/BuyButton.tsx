import { useEffect, useState } from 'react'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'

export function BuyButton({
  productId,
  large = false,
}: {
  productId: number
  large?: boolean
}) {
  const [loading, setLoading] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const handleClick = async () => {
    setLoading(true)
    try {
      const url = await createCheckoutSession({ data: productId })
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  const baseStyle: React.CSSProperties = {
    display: large ? 'block' : 'inline-block',
    width: large ? '100%' : 'auto',
    padding: large ? '1rem 2rem' : '0.5rem 1.25rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    border: '2px solid #0a0a0a',
    cursor: 'pointer',
    transition: 'background-color 0.2s, color 0.2s',
    textAlign: 'center',
  }

  if (stripeEnabled === false) {
    return (
      <button
        disabled
        style={{ ...baseStyle, backgroundColor: '#f3f4f6', color: '#9ca3af', border: '2px solid #e5e5e5', cursor: 'not-allowed' }}
        title="Checkout is not available"
      >
        Checkout Unavailable
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || stripeEnabled === null}
      style={{
        ...baseStyle,
        backgroundColor: loading || stripeEnabled === null ? '#f3f4f6' : '#0a0a0a',
        color: loading || stripeEnabled === null ? '#9ca3af' : '#fff',
        cursor: loading || stripeEnabled === null ? 'wait' : 'pointer',
      }}
      onMouseEnter={(e) => {
        if (!loading && stripeEnabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
          ;(e.currentTarget as HTMLButtonElement).style.color = '#0a0a0a'
        }
      }}
      onMouseLeave={(e) => {
        if (!loading && stripeEnabled) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0a0a0a'
          ;(e.currentTarget as HTMLButtonElement).style.color = '#fff'
        }
      }}
    >
      {loading ? 'Processing...' : 'Buy Now'}
    </button>
  )
}
