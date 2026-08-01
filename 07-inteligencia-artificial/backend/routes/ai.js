// src/routes/ai.js
import { Router } from 'express'
import { config } from '../config.js'
import Anthropic from '@anthropic-ai/sdk';
 
export const aiRouter = Router()
 
const anthropic = new Anthropic({apiKey: config.AnthropicKey});
 
aiRouter.post('/', async (req, res) => {
  const { text } = req.body
 
  if (!text) {
    return res.status(400).json({ error: 'El campo "text" es obligatorio.' })
  }
 
  try {
    const completion = await anthropic.messages.create({
      model: config.model,
      max_tokens: 1024,
      system: 'Eres un asistente útil que genera resúmenes concisos y claros.',
      messages: [
        {
          role: 'user',
          content: `Resume el siguiente texto:\n\n${text}`,
        },
      ],
    })

    const message = completion.content.find((block) => block.type === 'text')?.text ?? ''
    return res.json({ summary: message })
  } catch (error) {
    console.error('Error al llamar a AnthropicAI:', error)
    return res.status(500).json({ error: 'Error interno al procesar la solicitud.' })
  }
})