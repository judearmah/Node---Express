import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { users, getNextUserId } from '../data/db.js'

const SALT_ROUNDS = 10
const ALLOWED_ROLES = new Set(['admin', 'member'])

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

export async function register(req, res, next) {
  try {
    const { email, password, role = 'member' } = req.body ?? {}
    const normalizedEmail = normalizeEmail(email)

    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      return res.status(400).json({ error: 'A valid email is required.' })
    }
    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' })
    }

    const normalizedRole = typeof role === 'string' ? role.trim().toLowerCase() : ''
    if (!ALLOWED_ROLES.has(normalizedRole)) {
      return res.status(400).json({ error: "Role must be either 'admin' or 'member'." })
    }

    const existing = users.find((user) => user.email === normalizedEmail)
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const user = {
      id: getNextUserId(),
      email: normalizedEmail,
      role: normalizedRole,
      passwordHash,
    }
    users.push(user)

    res.status(201).json({ id: user.id, email: user.email, role: user.role })
  } catch (err) {
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {}
    const normalizedEmail = normalizeEmail(email)

    if (!normalizedEmail || typeof password !== 'string' || !password) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const user = users.find((u) => u.email === normalizedEmail)
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash)
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
    )

    res.json({ token })
  } catch (err) {
    next(err)
  }
}
