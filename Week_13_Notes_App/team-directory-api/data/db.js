let nextId = 5

export const people = [
  { id: 1, name: 'Ama Mensah', role: 'designer', available: true },
  { id: 2, name: 'Kwame Boateng', role: 'developer', available: true },
  { id: 3, name: 'Efua Osei', role: 'designer', available: false },
  { id: 4, name: 'Kofi Asante', role: 'product manager', available: true },
]

export function getNextId() {
  return nextId++
}
