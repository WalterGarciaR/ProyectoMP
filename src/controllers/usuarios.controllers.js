import sql from 'mssql'
import { getConnection } from '../database/connection.js'

export const creacionUsuario = async (req,res) =>{ //crear producto
  try{
        const pool = await getConnection()
        const result = await pool.request()

        .input('Usuario',sql.VARCHAR(50),req.body.Usuario)     
        .input('Tperfil',sql.INT,req.body.Tperfil)
        .input('Nombre',sql.VARCHAR(100),req.body.Nombre)
        .input('Apellido',sql.VARCHAR(100),req.body.Apellido)
	    .input('password',sql.VARCHAR(100), req.body.password)
	    .input('id_Fiscalia',sql.Int,req.body.id_Fiscalia)
	    .input('Idusuario',sql.Int,req.body.Idusuario)
	    .output('MensajeError',sql.VARCHAR(250))
	    .output('Error',sql.Int)
        .execute('Sp_Creacion_de_Usuarios');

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
export const edicionUsuario = async (req,res) =>{ //editar
  try{
        const pool = await getConnection()
        const result = await pool.request()
        .input('Usuario',sql.VARCHAR(50),req.body.Usuario)     
        .input('Tperfil',sql.INT,req.body.Tperfil)
        .input('Nombre',sql.VARCHAR(100),req.body.Nombre)
        .input('Apellido',sql.VARCHAR(100),req.body.Apellido)
	    .input('codigoU',sql.VARCHAR(100), req.body.codigoU)
	    .input('id_Fiscalia',sql.Int,req.body.id_Fiscalia)
	    .input('Idusuario',sql.Int,req.body.Idusuario)
	    .output('MensajeError',sql.VARCHAR(250))
	    .output('Error',sql.Int)
        .execute('Sp_edicion_de_Usuarios');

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
export const postConsultaUsuarios = async (req,res) =>{ //consulta
    try{
          const pool = await getConnection()
          const result = await pool.request()
            .input('Opcion',sql.Int,req.body.Opcion)   
            .input('Usuario',sql.VarChar(150),req.body.Usuario)
            .execute('sp_Extraer_usuario');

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
export const postingresoSistemaUsuarios = async (req,res) =>{ //ingreso
    
    try{
          const pool = await getConnection()
          const result = await pool.request()  
            .input('Usuario',sql.VarChar(150),req.body.Usuario)
            .input('Contrasenia',sql.VarChar(150),req.body.Contrasenia)
            .output('MensajeError',sql.VARCHAR(250))
	        .output('Error',sql.Int)
            .execute('sp_Ingreso_Sistema');

            if(result.output.Error != 0){
                 res.json({ mensaje: result.output.MensajeError,
                        datos: { error: result.output.Error}});
            }else{
                     res.json(result.recordset);
            }
    }
    catch (error) 
    {
        console.error('SQL error', error);
    }
}