import sql from 'mssql'

const dbSettings ={
    user:"sa",
    password:"Garcia1976",
    server:"localhost",
    database:"Casos_MP",
     options: {
        encrypt: false, //true cuando este en produccion
        trustServerCertificate: true // Para desarrollo local, si es necesario
    }
};

export const getConnection = async () =>{
    try{
        const pool = await sql.connect(dbSettings)
        return pool;
    }catch (error){
      console.error(error);      
    }
    
};
