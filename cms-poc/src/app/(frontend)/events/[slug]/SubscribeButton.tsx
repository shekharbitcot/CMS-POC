'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SubscribeButton({ eventId }: { eventId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  async function handleSubscribe() {
    setLoading(true)
    setError('')

    const meRes = await fetch('/api/users/me', { credentials: 'include' })
    if (!meRes.ok) {
      router.push('/login')
      return
    }
    const { user } = await meRes.json()

    const res = await fetch('/api/subscriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        user: user.id,
        event: eventId,
        subscribedAt: new Date().toISOString(),
      }),
    })

    if (res.ok) {
      setSubscribed(true)
    } else if (res.status === 401 || res.status === 403) {
      router.push('/login')
    } else {
      setError('Failed to subscribe. Please try again.')
    }
    setLoading(false)
  }

  if (subscribed) {
    return <p className="subscribed-msg">✓ You are subscribed to this event!</p>
  }

  return (
    <div>
      <button onClick={handleSubscribe} disabled={loading} className="btn-primary">
        {loading ? 'Subscribing...' : 'Subscribe to Event'}
      </button>
      {error && <p className="error-msg">{error}</p>}
    </div>
  )
}
