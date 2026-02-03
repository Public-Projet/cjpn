import { defineEventHandler, readBody, createError } from 'h3'
import { saveHistory } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Données invalides'
    })
  }

  saveHistory(body)
  return { message: 'Histoire mise à jour avec succès' }
})
