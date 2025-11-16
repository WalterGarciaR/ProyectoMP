import {Router} from "express"
import {postadminAsignacionCasos} from '../controllers/asignacionCaso.controllers.js'
import{postCosultaAsignacionCasos} from '../controllers/asignacionCaso.controllers.js'

const router = Router()

router.post('/expedienteAsignacionconsulta',postCosultaAsignacionCasos);
router.post('/admonAsignacioncasos',postadminAsignacionCasos);  

export default router