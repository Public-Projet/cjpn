import { defineEventHandler } from 'h3'
import { getHistory } from '~~/server/utils/storage'

export default defineEventHandler(async () => {
  return getHistory()
})
