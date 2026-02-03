export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, 'id') || '0')
  const events = getEvents()

  const eventItem = events.find((e: any) => e.id === id)

  if (!eventItem) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Event not found'
    })
  }

  return eventItem
})
