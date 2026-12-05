import { Router } from 'express'
import {
  getAllPeople,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
} from '../controllers/peopleController.js'
import { validatePerson } from '../middleware/validatePerson.js'
import { findPerson } from '../middleware/findPerson.js'

const router = Router()

router.get('/', getAllPeople)
router.get('/:id', findPerson, getPersonById)
router.post('/', validatePerson, createPerson)
router.patch('/:id', findPerson, updatePerson)
router.delete('/:id', findPerson, deletePerson)

export default router
