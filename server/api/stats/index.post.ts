import { defineEventHandler, readBody } from 'h3'
import { saveStats } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid stats data'
    })
  }

  saveStats(body)
  return { message: 'Stats updated successfully' }
})
