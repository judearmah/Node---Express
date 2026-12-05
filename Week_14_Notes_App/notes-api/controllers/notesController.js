import { notes, getNextId } from '../data/db.js'

export function getAllNotes(req, res) {
  const { pinned, q } = req.query
  let result = notes

  if (pinned === 'true') {
    result = result.filter((note) => note.pinned === true)
  } else if (pinned === 'false') {
    result = result.filter((note) => note.pinned === false)
  }

  if (typeof q === 'string' && q.trim() !== '') {
    const query = q.trim().toLowerCase()
    result = result.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.body.toLowerCase().includes(query) ||
        (note.category && note.category.toLowerCase().includes(query)),
    )
  }

  res.json(result)
}

export function getNoteById(req, res) {
  res.json(req.note)
}

export function createNote(req, res) {
  const { title, body = '', pinned = false, category } = req.body ?? {}

  const newNote = {
    id: getNextId(),
    title: title.trim(),
    body: typeof body === 'string' ? body.trim() : '',
    pinned: Boolean(pinned),
    ownerId: req.user.id,
    ...(typeof category === 'string' && category.trim() !== '' ? { category: category.trim() } : {}),
  }

  notes.push(newNote)
  res.status(201).json(newNote)
}

export function updateNote(req, res) {
  const note = req.note
  const { title, body, pinned, category } = req.body ?? {}

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3) {
      return res.status(400).json({ error: 'Title must be at least 3 characters.' })
    }
    note.title = title.trim()
  }

  if (body !== undefined) {
    note.body = typeof body === 'string' ? body.trim() : String(body)
  }

  if (pinned !== undefined) {
    note.pinned = Boolean(pinned)
  }

  if (category !== undefined && typeof category === 'string' && category.trim() !== '') {
    note.category = category.trim()
  }

  res.json(note)
}

export function deleteNote(req, res) {
  const index = notes.indexOf(req.note)
  notes.splice(index, 1)
  res.status(204).send()
}
