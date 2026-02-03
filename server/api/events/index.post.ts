export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.title || !body.date) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title and date are required'
    })
  }

  const events = getEvents()

  // Generate ID (max id + 1)
  const maxId = events.reduce((max: number, e: any) => e.id > max ? e.id : max, 0)
  const newId = maxId + 1

  const newEvent = {
    ...body,
    id: newId
  }

  events.push(newEvent)
  saveEvents(events)

  return newEvent
})
