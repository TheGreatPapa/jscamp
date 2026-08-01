// src/config.js
import 'dotenv/config'
 
export const config = {
  AnthropicKey: process.env.ANTHROPIC_API_KEY,
  model: process.env.MODEL ?? 'claude-haiku-4-5',
  port: process.env.PORT ?? 3000,
}