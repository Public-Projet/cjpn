import { defineEventHandler, readBody, getCookie, setCookie, createError } from 'h3'
import { getUsers, saveUsers } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  // Check authentication
  const cookie = getCookie(event, 'auth_token')
  if (!cookie) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Non autorisé'
    })
  }

  const sessionUser = JSON.parse(cookie)
  const body = await readBody(event)
  const { email, name, surname, currentPassword, newPassword } = body

  const users = getUsers()
  const userIndex = users.findIndex((u: any) => u.email === sessionUser.email)

  if (userIndex === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Utilisateur non trouvé'
    })
  }

  const user = users[userIndex]

  // If changing password, verify current password
  if (newPassword) {
    if (!currentPassword || user.password !== currentPassword) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Mot de passe actuel incorrect'
      })
    }
    user.password = newPassword
  }

  // Update profile info
  user.email = email || user.email
  user.name = name || user.name
  user.surname = surname || user.surname

  // Save changes
  saveUsers(users)

  // Update session cookie
  const updatedUser = {
    email: user.email,
    name: user.name,
    surname: user.surname,
    role: user.role
  }

  setCookie(event, 'auth_token', JSON.stringify(updatedUser), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24,
    path: '/'
  })

  return {
    message: 'Profil mis à jour avec succès',
    user: updatedUser
  }
})
