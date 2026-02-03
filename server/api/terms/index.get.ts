import { defineEventHandler } from 'h3'
import { getTerms } from '~~/server/utils/storage'

export default defineEventHandler(async () => {
  return getTerms()
})
