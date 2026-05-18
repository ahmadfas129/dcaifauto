import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

const SECRET = process.env.JWT_SECRET || 'dcaifauto_dev'

export async function hashPassword(pw) { return bcrypt.hash(pw, 10) }
export async function verifyPassword(pw, hash) { return bcrypt.compare(pw, hash) }

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}
export function verifyToken(token) {
  try { return jwt.verify(token, SECRET) } catch { return null }
}

export function getSession() {
  const token = cookies().get('dcaif_token')?.value
  if (!token) return null
  return verifyToken(token)
}
