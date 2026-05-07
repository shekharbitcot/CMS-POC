import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { notFound } from 'next/navigation'
import SubscribeButton from './SubscribeButton'

type Props = {
  params: Promise<{ slug: string }>
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'events',
    where: {
      and: [
        { slug: { equals: slug } },
        { status: { equals: 'published' } },
      ],
    },
  })

  if (!docs[0]) notFound()
  const event = docs[0]

  return (
    <div className="portal-content">
      {event.coverImage && (
        <img
          src={event.coverImage as string}
          alt={event.title}
          style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '8px', marginBottom: '24px' }}
        />
      )}
      <h1>{event.title}</h1>
      <div className="event-detail-meta">
        {event.location && <span>📍 {event.location}</span>}
        <span>
          🗓{' '}
          {new Date(event.startDate as string).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
          {event.endDate && (
            <> — {new Date(event.endDate as string).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</>
          )}
        </span>
      </div>
      <SubscribeButton eventId={String(event.id)} />
    </div>
  )
}
