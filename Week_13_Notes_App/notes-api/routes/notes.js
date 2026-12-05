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

const router = Router()

router.get('/', getAllNotes)
router.get('/:id', findNote, getNoteById)
router.post('/', validateNote, createNote)
router.patch('/:id', findNote, updateNote)
router.delete('/:id', findNote, deleteNote)

export default router
