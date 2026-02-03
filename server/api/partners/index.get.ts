import { defineEventHandler } from 'h3'
import { getPartners } from '~~/server/utils/storage'


export default defineEventHandler(async () => {
  return getPartners()
})
