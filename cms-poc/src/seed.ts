import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config.js'

async function seed() {
  const payload = await getPayload({ config })

  console.log('🌱 Seeding database...')

  // ── Media ──────────────────────────────────────────────────────────────────
  console.log('Creating media...')

  const [m1, m2, m3, m4, m5] = await Promise.all([
    payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: 'Tech Summit 2026 Banner' },
    }),
    payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: 'JavaScript Workshop Banner' },
    }),
    payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: 'Startup Networking Night Banner' },
    }),
    payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: 'AI Hackathon 2026 Banner' },
    }),
    payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: 'Product Design Seminar Banner' },
    }),
  ])

  console.log(`  ✓ ${[m1, m2, m3, m4, m5].map((m) => m.alt).join(', ')}`)

  // ── Users ──────────────────────────────────────────────────────────────────
  console.log('Creating users...')

  const [alice, bob, carol] = await Promise.all([
    payload.create({
      collection: 'users',
      overrideAccess: true,
      data: { email: 'alice@example.com', password: 'Password123!', role: 'member' },
    }),
    payload.create({
      collection: 'users',
      overrideAccess: true,
      data: { email: 'bob@example.com', password: 'Password123!', role: 'member' },
    }),
    payload.create({
      collection: 'users',
      overrideAccess: true,
      data: { email: 'carol@example.com', password: 'Password123!', role: 'member' },
    }),
  ])

  console.log(`  ✓ ${alice.email}, ${bob.email}, ${carol.email}`)

  // ── Events ─────────────────────────────────────────────────────────────────
  console.log('Creating events...')

  const [e1, e2, e3, e4, e5] = await Promise.all([
    payload.create({
      collection: 'events',
      overrideAccess: true,
      data: {
        title: 'Tech Summit 2026',
        slug: 'tech-summit-2026',
        startDate: '2026-06-10T09:00:00.000Z',
        endDate: '2026-06-11T18:00:00.000Z',
        location: 'Bangalore, India',
        status: 'published',
        coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      },
    }),
    payload.create({
      collection: 'events',
      overrideAccess: true,
      data: {
        title: 'JavaScript Workshop',
        slug: 'javascript-workshop-june',
        startDate: '2026-06-20T10:00:00.000Z',
        endDate: '2026-06-20T17:00:00.000Z',
        location: 'Mumbai, India',
        status: 'published',
        coverImage: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800',
      },
    }),
    payload.create({
      collection: 'events',
      overrideAccess: true,
      data: {
        title: 'Startup Networking Night',
        slug: 'startup-networking-july',
        startDate: '2026-07-05T18:00:00.000Z',
        endDate: '2026-07-05T21:00:00.000Z',
        location: 'Delhi, India',
        status: 'published',
        coverImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
      },
    }),
    payload.create({
      collection: 'events',
      overrideAccess: true,
      data: {
        title: 'AI Hackathon 2026',
        slug: 'ai-hackathon-2026',
        startDate: '2026-07-18T08:00:00.000Z',
        endDate: '2026-07-19T20:00:00.000Z',
        location: 'Hyderabad, India',
        status: 'published',
        coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      },
    }),
    payload.create({
      collection: 'events',
      overrideAccess: true,
      data: {
        title: 'Product Design Seminar',
        slug: 'product-design-seminar',
        startDate: '2026-08-12T10:00:00.000Z',
        endDate: '2026-08-12T16:00:00.000Z',
        location: 'Pune, India',
        status: 'published',
        coverImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800',
      },
    }),
  ])

  console.log(`  ✓ ${[e1, e2, e3, e4, e5].map((e) => e.title).join(', ')}`)

  // ── Subscriptions ──────────────────────────────────────────────────────────
  console.log('Creating subscriptions...')

  await Promise.all([
    payload.create({
      collection: 'subscriptions',
      overrideAccess: true,
      data: { user: alice.id, event: e1.id, subscribedAt: new Date().toISOString() },
    }),
    payload.create({
      collection: 'subscriptions',
      overrideAccess: true,
      data: { user: alice.id, event: e4.id, subscribedAt: new Date().toISOString() },
    }),
    payload.create({
      collection: 'subscriptions',
      overrideAccess: true,
      data: { user: bob.id, event: e2.id, subscribedAt: new Date().toISOString() },
    }),
    payload.create({
      collection: 'subscriptions',
      overrideAccess: true,
      data: { user: bob.id, event: e3.id, subscribedAt: new Date().toISOString() },
    }),
    payload.create({
      collection: 'subscriptions',
      overrideAccess: true,
      data: { user: carol.id, event: e1.id, subscribedAt: new Date().toISOString() },
    }),
  ])

  console.log('  ✓ 5 subscriptions created')

  console.log('\n✅ Seeding complete!')
  console.log('   Media        : 5 records')
  console.log('   Users        : alice, bob, carol  (password: Password123!)')
  console.log('   Events       : 5 published events')
  console.log('   Subscriptions: 5 records')

  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
