// src/app.js
import 'dotenv/config'
import express from 'express'
import { aiRouter } from './routes/ai.js'
import { config } from './config.js'
import cors from 'cors'
 
const app = express()
 
app.use(express.json())
app.use('/ai', aiRouter)
app.use('/jobs',aiRouter)
app.use(cors({origin: 'http://localhost:5173'}))
app.listen (config.port, () => {
    console.log(`servidor corriendo en http://localhost:${config.port}`)
})
 
export { app }