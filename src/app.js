import express from 'express'
import usuariosRoutes from './routes/usuarios.routes.js'
import expedienteRoutes from './routes/expediente.routes.js'
import asignacioncasoRoutes from './routes/asignacionCaso.routes.js'

const app = express();
app.use(express.json());

app.use(usuariosRoutes);
app.use(expedienteRoutes);
app.use(asignacioncasoRoutes);

export default  app
