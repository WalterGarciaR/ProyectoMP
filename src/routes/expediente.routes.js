import {Router} from "express"
import {postadminCasos} from '../controllers/expediente.controllers.js'
import{postCosultaCasos} from '../controllers/expediente.controllers.js'

const router = Router()

router.post('/expedienteconsulta',postCosultaCasos);
router.post('/admoncasos', postadminCasos);  

export default router