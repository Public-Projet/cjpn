export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const news = getNews()

  const newNews = news.filter((n: any) => n.slug !== slug)

  if (newNews.length === news.length) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found'
    })
  }

  saveNews(newNews)

  return { success: true }
})
