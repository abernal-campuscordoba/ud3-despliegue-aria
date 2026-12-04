const app = require("./app");
const puerto = process.env.PORT ?? 3000;
app.listen(puerto, (error) => {
 if (error) throw error;
 console.log("API de pedidos en http://localhost:" + puerto);
 console.log("Entorno: " + process.env.NODE_ENV);
});

app.use((err, req, res, next) => {
  const status = err.status || (err.message === 'Producto desconocido' ? 400 : 500);
  res.status(status).json({ error: err.message || 'Error interno del servidor' });
});