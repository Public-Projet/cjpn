import { defineEventHandler, getQuery } from 'h3'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const eventId = query.eventId ? Number(query.eventId) : null
  const search = query.search ? String(query.search).toLowerCase() : null

  let participations = getParticipations()

  // Filter by Event ID
  if (eventId) {
    participations = participations.filter((p: any) => p.eventId === eventId)
  }

  // Filter by Search (Name or Email)
  if (search) {
    participations = participations.filter((p: any) =>
      p.name.toLowerCase().includes(search) ||
      p.email.toLowerCase().includes(search)
    )
  }

  // Enrich with Event Title
  const events = getEvents()
  if (events.length > 0) {
    participations = participations.map((p: any) => {
      const ev = events.find((e: any) => e.id === p.eventId)
      return {
        ...p,
        eventTitle: ev ? ev.title : 'Événement inconnu'
      }
    })
  }

  // Sort by date desc
  participations.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return participations
})
