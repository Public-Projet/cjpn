import { defineEventHandler } from 'h3'
import { getStats } from '~~/server/utils/storage'

export default defineEventHandler(async () => {
  return getStats()
})
