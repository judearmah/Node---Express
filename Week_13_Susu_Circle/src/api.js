import axios from 'axios'

// One axios instance for the whole app. Every request is relative to this baseURL,
// so pages only write api.get('/groups'), api.post('/members', ...), and so on.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000',
  timeout: 8000,
})

// Turns any axios error into one short sentence a person can read.
export function getErrorMessage(error) {
  if (error.response) {
    return `The server answered with status ${error.response.status}.`
  }
  if (error.code === 'ECONNABORTED') {
    return 'The server took too long to answer. Please try again.'
  }
  if (error.request) {
    return 'Could not reach the server. Is susu-circle-api running? (npm run dev in susu-circle-api)'
  }
  return error.message
}

export default api
