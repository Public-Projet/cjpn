export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, 'id') || '0')
  const events = getEvents()

  const newEvents = events.filter((e: any) => e.id !== id)

  if (newEvents.length === events.length) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Event not found'
    })
  }

  saveEvents(newEvents)

  return { success: true }
})
