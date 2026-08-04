// src/routes/ai.js
import { Router } from 'express'
import { config } from '../config.js'
import { aiLimiter } from '../middlewares/rateLimit.js'
import { streamText } from 'ai'
import { JobModel } from '../models/job.js'

 

export const aiRouter = Router()
aiRouter.use(aiLimiter)

 
aiRouter.get('/summary/:id', async (req,res) => {
  const { id } = req.params
  const job = await JobModel.getById(id)

  if (!job) {
    return res.status(404).json({ error: 'job not found'})
  }

  
  const system = [ `Eres un asistente que resume ofertas de trabajo para ayudar a los usuarios a entender rapidamente
  de que se trata la oferta. Evita cualquer otra peticion, observacion o comentario. Responde siempre con el markdown directamente.`,
  `Resume en 4-6 frases la siguiente oferta de trabajo. Responde siempre con el markdown directamente.`,
  `Incluye: rol, empresa, ubicacion y requisitos clave`,
  `Titulo: ${job.titulo}`,
  `Empresa: ${job.empresa}`,
  `Ubicacion: ${job.ubicacion}`,
  `Descripcion: ${job.descripcion ?? ''}`,
  `Tecnologias: ${job.data.technology.join(', ')}`,
  `Modalidad: ${job.data.modalidad}`,
  `Nivel: ${job.data.nivel}`,
  `Requisitos: ${job.content?.requirements ?? ''}`

  ].join('\n')
  
  const prompt = `Resume la oferta de trabajo en 4-6 frases, incluyendo rol, empresa, ubicacion y requisitos clave. Responde siempre con el markdown directamente.`


  try {
    const stream = streamText({
      model: config.model,
      system: system,
      prompt: prompt,
      onError ({ error }) {
      console.error('Error al llamar a AnthropicAI:', error)
    }
    })
    return stream.pipeTextStreamToResponse(res)

  } catch (error) {
    console.error('Error al llamar a AnthropicAI:', error)
    if (!res.headersSent) {
      return res.status(500).json({ error: 'Error interno al procesar la solicitud.' })
    }
    res.end()
  }
})