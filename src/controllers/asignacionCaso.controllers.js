import sql from 'mssql'
import { getConnection } from '../database/connection.js'

export const postadminAsignacionCasos = async (req,res) =>{ //crear producto
  try{
        const pool = await getConnection()
        const result = await pool.request()
            .input('Opcion',sql.Int,req.body.Opcion)   
            .input('Id_caso',sql.Int,req.body.Id_caso)
            .input('Id_Usuario',sql.Int,req.body.Id_Usuario)
            .input('Id_Estado',sql.Int,req.body.Id_Estado)
            .output('MensajeError',sql.VarChar(250))
            .output('Error',sql.Int)
            .execute('sp_Asignar_Casos');

            if(result.output.Error == 0){

                res.json({ mensaje: result.output.MensajeError,
                        datos: { error: result.output.Error }});
            }
            else{
                res.json({ mensaje: result.output.MensajeError,
                        datos: { error: result.output.Error }});
                  res.json();  
            }
    }
    catch (error) 
    {
        console.error('SQL error', error);
    }
}
export const postCosultaAsignacionCasos = async (req,res) =>{ //consulta
    try{
          const pool = await getConnection()
          const result = await pool.request()
            .input('Opcion',sql.Int,req.body.Opcion)   
            .input('Id_caso',sql.VarChar(150),req.body.Id_caso)
            .input('Id_Estado',sql.Int,req.body.Id_Estado)
            .input('fechaI',sql.VarChar(12),req.body.FechaInicial)
            .input('fechaf',sql.VarChar(12),req.body.FechaFinal)
            .execute('sp_Extraer_AsignacionDecasos');

             if(result.recordset.length == 0){
                  res.json({ mensaje: "Registro no se encuentra",
                        datos: { error: 404 }});
             }
             else{
                res.json(result.recordset);
            }
    }
    catch (error) 
    {
        console.error('SQL error', error);
    }
}