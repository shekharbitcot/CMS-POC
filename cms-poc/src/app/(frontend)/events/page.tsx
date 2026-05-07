import { getPayload } from 'payload'
import configPromise from '@payload-config'
import Link from 'next/link'

export default async function EventsPage() {
  const payload = await getPayload({ config: configPromise })
  const { docs: events } = await payload.find({
    collection: 'events',
    where: { status: { equals: 'published' } },
    sort: 'startDate',
  })

  return (
    <div className="portal-content">
      <h1>Upcoming Events</h1>
      {events.length === 0 && (
        <p className="empty-state">No published events yet.</p>
      )}
      {events.map((event) => (
        <Link key={event.id} href={`/events/${event.slug}`} className="event-card">
          <h2>{event.title}</h2>
          <p className="meta">
            {event.location && <span>{event.location} &nbsp;·&nbsp; </span>}
            {new Date(event.startDate as string).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </Link>
      ))}
    </div>
  )
}
