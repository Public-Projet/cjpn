import { defineEventHandler, readBody, createError, getRouterParam } from 'h3'
import { getPartners, savePartners } from '~~/server/utils/storage'


export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)

  const partners = getPartners()
  const index = partners.findIndex((p: any) => p.id === id)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Partenaire non trouvé'
    })
  }

  partners[index] = {
    ...partners[index],
    ...body,
    id,
    updatedAt: new Date().toISOString()
  }

  savePartners(partners)

  return partners[index]
})
