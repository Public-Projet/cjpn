import { defineEventHandler, readBody, createError } from 'h3'
import { getContacts, saveContacts } from '~~/server/utils/storage'
import { sendContactEmails } from '~~/server/utils/email'

export default defineEventHandler(async (event) => {
  console.log('POST /api/contact hit')
  const body = await readBody(event)

  if (!body.name || !body.email || !body.subject || !body.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tous les champs sont requis'
    })
  }

  const contacts = getContacts()

  // Generate Ticket Number: TKT-YYYYMMDD-RAND
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const rand = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  const ticketNumber = `TKT-${date}-${rand}`

  const newContact = {
    id: Date.now(),
    ticketNumber,
    name: body.name,
    email: body.email,
    subject: body.subject,
    message: body.message,
    status: 'pending', // pending, resolved, etc.
    createdAt: new Date().toISOString()
  }

  contacts.push(newContact)
  saveContacts(contacts)

  // Send emails (background)
  // We wrap it in a try-catch to not block the response if email fails
  try {
    await sendContactEmails({
      name: body.name,
      email: body.email,
      subject: body.subject,
      message: body.message,
      ticketNumber
    })
  } catch (e) {
    console.error('Email sending failed:', e)
  }

  return {
    success: true,
    ticketNumber
  }
})
