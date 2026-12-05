import { people, getNextId } from '../data/db.js'

export function getAllPeople(req, res) {
  const { available, role } = req.query
  let result = people

  if (available === 'true') {
    result = result.filter((person) => person.available === true)
  } else if (available === 'false') {
    result = result.filter((person) => person.available === false)
  }

  if (typeof role === 'string' && role.trim() !== '') {
    const targetRole = role.trim().toLowerCase()
    result = result.filter((person) => person.role.toLowerCase() === targetRole)
  }

  res.json(result)
}

export function getPersonById(req, res) {
  res.json(req.person)
}

export function createPerson(req, res) {
  const { name, role, available = true } = req.body ?? {}

  const newPerson = {
    id: getNextId(),
    name: name.trim(),
    role: role.trim(),
    available: Boolean(available),
  }

  people.push(newPerson)
  res.status(201).json(newPerson)
}

export function updatePerson(req, res) {
  const person = req.person
  const { name, role, available } = req.body ?? {}

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ error: 'Name cannot be empty.' })
    }
    person.name = name.trim()
  }

  if (role !== undefined) {
    if (typeof role !== 'string' || role.trim() === '') {
      return res.status(400).json({ error: 'Role cannot be empty.' })
    }
    person.role = role.trim()
  }

  if (available !== undefined) {
    person.available = Boolean(available)
  }

  res.json(person)
}

export function deletePerson(req, res) {
  const index = people.indexOf(req.person)
  people.splice(index, 1)
  res.status(204).send()
}
