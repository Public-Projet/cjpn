import { defineEventHandler, readBody, createError } from 'h3'
import { getPartners, savePartners } from '~~/server/utils/storage'


export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.logo) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nom et Logo sont requis'
    })
  }

  const partners = getPartners()

  const newPartner = {
    id: Date.now(),
    name: body.name,
    logo: body.logo,
    website: body.website || '',
    createdAt: new Date().toISOString()
  }

  partners.push(newPartner)
  savePartners(partners)

  return newPartner
})
