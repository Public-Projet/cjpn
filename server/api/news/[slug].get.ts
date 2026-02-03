export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const news = getNews()

  const article = news.find((n: any) => n.slug === slug)

  if (!article) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found'
    })
  }

  return article
})
