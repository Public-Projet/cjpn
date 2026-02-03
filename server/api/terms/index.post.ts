import { defineEventHandler, readBody } from 'h3'
import { saveTerms } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Update lastUpdated to current date
  body.lastUpdated = new Date().toISOString().split('T')[0]

  saveTerms(body)
  return { success: true, message: 'Conditions mises à jour avec succès' }
})
