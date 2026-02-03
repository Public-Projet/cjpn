import { defineEventHandler, readBody, createError } from 'h3'
import { getUsers, saveUsers } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  // SECURITY: Only super_admin can perform these actions
  // We assume middleware/auth checks for logged in, but we must check role
  const user = JSON.parse(getCookie(event, 'auth_token') || '{}')
  if (user.role !== 'super_admin') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Accès refusé'
    })
  }

  const body = await readBody(event)
  const { action, targetEmail, newRole } = body

  if (!targetEmail) {
    throw createError({ statusCode: 400, statusMessage: 'Email cible requis' })
  }

  // Prevent self-modification/deletion to avoid locking out
  if (targetEmail === user.email) {
    throw createError({ statusCode: 400, statusMessage: 'Vous ne pouvez pas modifier votre propre compte ici.' })
  }

  const users = getUsers()
  const targetIndex = users.findIndex((u: any) => u.email === targetEmail)

  if (targetIndex === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Utilisateur non trouvé' })
  }

  if (action === 'delete') {
    users.splice(targetIndex, 1)
    saveUsers(users)
    return { message: 'Utilisateur supprimé avec succès' }
  }

  if (action === 'update_role') {
    if (!['admin', 'super_admin'].includes(newRole)) {
      throw createError({ statusCode: 400, statusMessage: 'Rôle invalide' })
    }
    users[targetIndex].role = newRole
    saveUsers(users)
    return { message: 'Rôle mis à jour avec succès' }
  }

  throw createError({ statusCode: 400, statusMessage: 'Action invalide' })
})

function getCookie(event: any, name: string) {
  // Helper to get cookie since we are not in component
  // h3 has parseCookies
  const cookies = parseCookies(event)
  return cookies[name]
}
