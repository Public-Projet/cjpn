import { defineEventHandler } from 'h3'
import { getNews } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const news = getNews()
  // Sort by date descending
  return [...news].sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
})
