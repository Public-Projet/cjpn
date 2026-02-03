import { defineEventHandler, readBody, createError, getRouterParam } from 'h3'
import { getContacts, saveContacts } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)

  const contacts = getContacts()
  const index = contacts.findIndex((c: any) => c.id === id)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Message non trouvé'
    })
  }

  contacts[index] = {
    ...contacts[index],
    ...body,
    id, // Preserve ID
    updatedAt: new Date().toISOString()
  }

  saveContacts(contacts)

  return contacts[index]
})
