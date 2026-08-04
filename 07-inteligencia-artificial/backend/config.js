// src/config.js
import 'dotenv/config'
import { anthropic } from '@ai-sdk/anthropic'
 
export const config = {
  AnthropicKey: process.env.ANTHROPIC_API_KEY,
  model: anthropic('claude-haiku-4-5'),
  port: process.env.PORT ?? 3000,
}
export const DEFAULTS = {
  LIMIT_PAGINATION: 10,
  LIMIT_OFFSET: 0
}