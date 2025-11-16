import sql from 'mssql'
import { getConnection } from '../database/connection.js'

export const postadminCasos = async (req,res) =>{ //crear producto
    
   try{
        const pool = await getConnection()
        const result = await pool.request()
            .input('Opcion',sql.Int,req.body.Opcion)   
            .input('Id_caso',sql.VarChar(150),req.body.Id_caso)
            .input('Id',sql.Int,req.body.Id)
            .input('Id_Fiscalia',sql.Int,req.body.Id_Fiscalia)
            .input('Descripcion_Caso',sql.VarChar(800),req.body.Descripcion_Caso)
            .input('Id_Usuario',sql.Int,req.body.Id_Usuario)
            .output('MensajeError',sql.VarChar(250))
            .output('Error',sql.Int)
            .execute('sp_admin_Casos');

            if(result.output.Error == 0){
                if(req.body.Opcion == 1){
                    res.json({ mensaje: "Grabado Exitosamente",
                        datos: { error: 0 }});
                }
                else
                {
                    res.json({ mensaje: "Actualizado Exitosamente",
                        datos: { error: 0 }});
                }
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
export const postCosultaCasos = async (req,res) =>{ //consulta
    try{
          const pool = await getConnection()
          const result = await pool.request()
            .input('Opcion',sql.Int,req.body.Opcion)   
            .input('Id_caso',sql.VarChar(150),req.body.Id_caso)
            .input('fechaI',sql.VarChar(12),req.body.FechaInicial)
            .input('fechaf',sql.VarChar(12),req.body.FechaFinal)
            .execute('sp_Extraer_casos');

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