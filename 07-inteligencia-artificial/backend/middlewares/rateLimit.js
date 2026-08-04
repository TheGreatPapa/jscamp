// src/middleware/rateLimit.js
import rateLimit from 'express-rate-limit'
 
export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // ventana de 15 minutos
  limit: 10,                    // máximo 10 peticiones por ventana
  message: {
    error: 'Demasiadas peticiones. Espera 15 minutos antes de intentarlo de nuevo.',
  },
  standardHeaders: true,   // cabeceras RateLimit-* (RFC 6585)
  legacyHeaders: false,    // desactiva cabeceras X-RateLimit-* obsoletas
})