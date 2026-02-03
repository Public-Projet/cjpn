import fs from 'node:fs'
import path from 'node:path'
import { readMultipartFormData } from 'h3'

export default defineEventHandler(async (event) => {
  // Read multipart form data
  const parts = await readMultipartFormData(event)

  if (!parts || parts.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No file uploaded'
    })
  }

  // Assuming first part is the file
  const file = parts[0]

  if (!file.filename) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid file'
    })
  }

  // Define upload directory (public/uploads)
  const uploadDir = path.resolve(process.cwd(), 'public', 'uploads')
  const galleryDir = path.join(uploadDir, 'gallery')

  // Create directory if not exists
  if (!fs.existsSync(galleryDir)) {
    fs.mkdirSync(galleryDir, { recursive: true })
  }

  // Generate unique filename
  const timestamp = Date.now()
  const extension = path.extname(file.filename)
  const newFilename = `upload-${timestamp}${extension}`
  const filePath = path.join(galleryDir, newFilename)

  // Save file
  fs.writeFileSync(filePath, file.data)

  // Return public URL
  return {
    url: `/uploads/gallery/${newFilename}`
  }
})
