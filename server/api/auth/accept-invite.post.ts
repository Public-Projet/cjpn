import { defineEventHandler, readBody, createError } from 'h3'
import { getInvitations, saveInvitations, getUsers, saveUsers } from '~~/server/utils/storage'
import { hashPassword } from '~~/server/utils/password'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { token, name, surname, password } = body

  if (!token || !name || !surname || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tous les champs sont requis'
    })
  }

  const invitations = getInvitations()
  const inviteIndex = invitations.findIndex((i: any) => i.token === token)

  if (inviteIndex === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Invitation invalide ou expirée'
    })
  }

  const invite = invitations[inviteIndex]

  if (new Date(invite.expiresAt) < new Date()) {
    invitations.splice(inviteIndex, 1)
    saveInvitations(invitations)
    throw createError({
      statusCode: 400,
      statusMessage: 'L\'invitation a expiré'
    })
  }

  // Create user
  const users = getUsers()
  const newUser = {
    email: invite.email,
    password: hashPassword(password),
    name,
    surname,
    role: invite.role || 'admin'
  }

  users.push(newUser)
  saveUsers(users)

  // Delete invitation
  invitations.splice(inviteIndex, 1)
  saveInvitations(invitations)

  return {
    message: 'Compte administrateur créé avec succès. Vous pouvez maintenant vous connecter.'
  }
})
