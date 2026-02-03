import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto'

export const hashPassword = (password: string): string => {
  const salt = randomBytes(16).toString('hex')
  const hashedPassword = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hashedPassword}`
}

export const verifyPassword = (password: string, storedHash: string): boolean => {
  // Graceful handling for legacy plain text passwords
  if (!storedHash.includes(':')) {
    return password === storedHash
  }

  const [salt, key] = storedHash.split(':')
  const hashedBuffer = scryptSync(password, salt, 64)
  const keyBuffer = Buffer.from(key, 'hex')
  return timingSafeEqual(hashedBuffer, keyBuffer)
}
