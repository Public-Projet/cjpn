export default defineEventHandler(async (event) => {
  const gallery = getGallery()
  // Return newest first by ID (assuming ID increments)
  return gallery.sort((a: any, b: any) => b.id - a.id)
})
