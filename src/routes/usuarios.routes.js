import { Router } from "express"
import {postConsultaUsuarios} from '../controllers/usuarios.controllers.js'
import {creacionUsuario} from '../controllers/usuarios.controllers.js'
import {edicionUsuario} from '../controllers/usuarios.controllers.js'
import {postingresoSistemaUsuarios} from '../controllers/usuarios.controllers.js'

const router = Router()

router.post('/consultaUsuario',postConsultaUsuarios);
router.post('/usuarioIngreso',creacionUsuario);
router.post('/usuarioEdicion',edicionUsuario);  
router.post('/ingresoSystema',postingresoSistemaUsuarios);  

export default router