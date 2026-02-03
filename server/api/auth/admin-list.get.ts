import { defineEventHandler, createError } from 'h3'
import { getUsers, getInvitations } from '~~/server/utils/storage'

export default defineEventHandler(async (event) => {
  // Only return public info
  const users = getUsers().map((u: any) => ({
    email: u.email,
    name: u.name,
    surname: u.surname,
    role: u.role
  }))

  const invitations = getInvitations().map((i: any) => ({
    email: i.email,
    expiresAt: i.expiresAt,
    createdAt: i.createdAt
  }))

  return {
    users,
    invitations
  }
})
