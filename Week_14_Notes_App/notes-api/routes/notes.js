import { Router } from 'express'
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/notesController.js'
import { validateNote } from '../middleware/validateNote.js'
import { findNote } from '../middleware/findNote.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

router.get('/', getAllNotes)
router.get('/:id', findNote, getNoteById)
router.post('/', requireAuth, validateNote, createNote)
router.patch('/:id', requireAuth, findNote, updateNote)
router.delete('/:id', requireAuth, findNote, deleteNote)

export default router
