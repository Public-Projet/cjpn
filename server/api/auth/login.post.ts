import { defineEventHandler, readBody, createError, setCookie } from 'h3'
import { getUsers, saveUsers } from '~~/server/utils/storage'
import { verifyPassword, hashPassword } from '~~/server/utils/password'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  const users = getUsers()
  const userIndex = users.findIndex((u: any) => u.email === email)
  const userMatch = users[userIndex]

  if (userMatch && verifyPassword(password, userMatch.password)) {
    // Upgrade password security if it was plain text or needs rehash
    if (!userMatch.password.includes(':')) {
      try {
        userMatch.password = hashPassword(password)
        users[userIndex] = userMatch
        saveUsers(users)
      } catch (writeError) {
        console.error('[Login] Failed to auto-update password hash:', writeError)
        // Continue login anyway even if write fails
      }
    }

    const user = {
      email: userMatch.email,
      name: userMatch.name,
      surname: userMatch.surname,
      role: userMatch.role
    }

    // Set cookie that expires in 1 day
    setCookie(event, 'auth_token', JSON.stringify(user), {
      httpOnly: true, // Secure, JS can't read
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    })

    return {
      user
    }
  }

  throw createError({
    statusCode: 401,
    statusMessage: 'Email ou mot de passe incorrect'
  })
})
