import { notes } from '../data/db.js'

export function findNote(req, res, next) {
  const id = Number(req.params.id)
  const note = notes.find((item) => item.id === id)

  if (!note) {
    return res.status(404).json({ error: 'Note not found' })
  }

  req.note = note
  next()
}
