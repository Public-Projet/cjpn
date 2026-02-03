import { defineEventHandler, readBody, createError } from 'h3'
import { getInvitations, saveInvitations, getUsers } from '~~/server/utils/storage'
import { sendInvitationEmail } from '~~/server/utils/email'
import { randomBytes } from 'node:crypto'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, role } = body

  if (!email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email requis'
    })
  }

  // Check if user already exists
  const users = getUsers()
  if (users.find((u: any) => u.email === email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Cet utilisateur existe déjà'
    })
  }

  const invitations = getInvitations()

  // Check if already invited
  if (invitations.find((i: any) => i.email === email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Une invitation a déjà été envoyée à cet email'
    })
  }

  // Generate token
  const token = randomBytes(32).toString('hex')
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + 48) // 48 hours validity

  const newInvite = {
    email,
    role: role || 'admin',
    token,
    expiresAt: expiresAt.toISOString(),
    createdAt: new Date().toISOString()
  }

  invitations.push(newInvite)
  saveInvitations(invitations)

  // Send invitation email
  const origin = getRequestURL(event).origin
  const inviteUrl = `${origin}/auth/accept-invite?token=${token}`
  await sendInvitationEmail(email, inviteUrl)

  return {
    message: 'Invitation créée avec succès',
    token,
    url: `/auth/accept-invite?token=${token}`
  }
})
