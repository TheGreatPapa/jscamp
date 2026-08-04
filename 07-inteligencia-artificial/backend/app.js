// src/app.js
import 'dotenv/config'
import { corsMiddleware } from './middlewares/cors.js'
import express from 'express'
import { aiRouter } from './routes/ai.js'
import { jobsRouter } from './routes/jobs.js'

// app.js solo configura la aplicación Express. No abre ningún puerto:
// de arrancar el servidor se encarga server.js.
const app = express()

app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS ?? 0))
app.use(corsMiddleware())
app.use(express.json())
app.use('/ai', aiRouter)
app.use('/jobs', jobsRouter)

export { app }
