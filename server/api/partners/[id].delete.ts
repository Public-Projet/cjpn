import { defineEventHandler, createError, getRouterParam } from 'h3'
import { getPartners, savePartners } from '~~/server/utils/storage'


export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  const partners = getPartners()
  const filteredPartners = partners.filter((p: any) => p.id !== id)

  if (partners.length === filteredPartners.length) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Partenaire non trouvé'
    })
  }

  savePartners(filteredPartners)

  return { success: true }
})
