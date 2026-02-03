import { defineEventHandler, readBody, createError } from 'h3'

interface Participation {
  id: number;
  eventId: number;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.email || !body.phone || !body.eventId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields'
    })
  }

  let participations: Participation[] = getParticipations()

  const newParticipation: Participation = {
    id: Date.now(),
    eventId: Number(body.eventId),
    name: body.name,
    email: body.email,
    phone: body.phone,
    createdAt: new Date().toISOString()
  }

  participations.push(newParticipation)
  saveParticipations(participations)

  return { success: true, participation: newParticipation }
})
