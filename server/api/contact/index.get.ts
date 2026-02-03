import { defineEventHandler, getQuery } from 'h3'
import { getContacts } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const search = query.search ? String(query.search).toLowerCase() : null

  let contacts = getContacts()

  if (search) {
    contacts = contacts.filter((c: any) =>
      c.name.toLowerCase().includes(search) ||
      c.email.toLowerCase().includes(search) ||
      c.ticketNumber.toLowerCase().includes(search) ||
      c.subject.toLowerCase().includes(search)
    )
  }

  // Sort by date desc
  contacts.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return contacts
})
