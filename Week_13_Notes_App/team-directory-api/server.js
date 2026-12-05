import express from 'express'
import cors from 'cors'
import peopleRouter from './routes/people.js'
import { logger } from './middleware/logger.js'
import { requireNonEmptyBody } from './middleware/requireNonEmptyBody.js'
import { notFound, errorHandler } from './middleware/errorHandlers.js'

const app = express()
const PORT = process.env.PORT || 4001

app.use(cors(), logger, express.json(), requireNonEmptyBody)

app.use('/people', peopleRouter)

app.use(notFound, errorHandler)

app.listen(PORT, () => {
  console.log(`team-directory-api running on http://localhost:${PORT}`)
})
