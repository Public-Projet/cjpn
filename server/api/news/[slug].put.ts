export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const body = await readBody(event)
  const news = getNews()

  const index = news.findIndex((n: any) => n.slug === slug)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found'
    })
  }

  // Check if slug is changing and collision
  if (body.slug && body.slug !== slug) {
    if (news.find((n: any) => n.slug === body.slug)) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Slug already exists'
      })
    }
  }

  // Update logic: merge existing with body
  news[index] = { ...news[index], ...body }

  saveNews(news)

  return news[index]
})
