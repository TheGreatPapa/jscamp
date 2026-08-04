// src/server.js
import 'dotenv/config'
import { app } from './app.js'
import { config } from './config.js'

// Punto de entrada de la aplicación. Al separar el arranque de la configuración,
// los tests pueden importar `app` sin que se abra un puerto automáticamente.
app.listen(config.port, () => {
  console.log(`servidor corriendo en http://localhost:${config.port}`)
})
