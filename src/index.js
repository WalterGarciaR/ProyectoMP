import app from './app.js'

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
  console.log("Swagger UI disponible en http://localhost:3000/api-docs");
});