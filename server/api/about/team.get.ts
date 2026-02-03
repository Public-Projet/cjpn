import { defineEventHandler } from 'h3'
import { getTeam } from '~~/server/utils/storage'

export default defineEventHandler(async () => {
  return getTeam()
})
