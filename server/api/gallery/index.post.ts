export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.title || !body.image || !body.category) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title, image and category are required'
    })
  }

  const gallery = getGallery()

  // Generate ID (max id + 1)
  const maxId = gallery.reduce((max: number, g: any) => g.id > max ? g.id : max, 0)
  const newId = maxId + 1

  const newItem = {
    ...body,
    id: newId
  }

  gallery.push(newItem)
  saveGallery(gallery)

  return newItem
})
