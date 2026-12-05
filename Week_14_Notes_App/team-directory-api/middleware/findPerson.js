import { people } from '../data/db.js'

export function findPerson(req, res, next) {
  const id = Number(req.params.id)
  const person = people.find((item) => item.id === id)

  if (!person) {
    return res.status(404).json({ error: 'Person not found' })
  }

  req.person = person
  next()
}
