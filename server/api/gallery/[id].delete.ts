export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, 'id') || '0')
  const gallery = getGallery()

  const newGallery = gallery.filter((g: any) => g.id !== id)

  if (newGallery.length === gallery.length) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Item not found'
    })
  }

  saveGallery(newGallery)

  return { success: true }
})
