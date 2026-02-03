import { defineEventHandler } from 'h3'
import { getEvents } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const events = getEvents()
  // Just return raw events, sorting can be done on frontend or here.
  // Let's sort by date descending by default (newest/future first logic depends on consumer)
  return [...events].sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
})
