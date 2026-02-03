export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, 'id') || '0')
  const body = await readBody(event)
  const events = getEvents()

  const index = events.findIndex((e: any) => e.id === id)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Event not found'
    })
  }

  // Update logic: merge existing with body (prevent ID change)
  events[index] = { ...events[index], ...body, id: id }

  saveEvents(events)

  return events[index]
})
