import express from 'express';
import productsRouter from './src/routes/products.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  next();
});

app.use((req, res, next) => {
  console.log(`Datos: ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('Hola mundo!');
});

app.use(productsRouter);

//
app.get('/ping', (req, res, next) => {
  res.status(200).send("pong");
  console.log("Ping recibido");
  //next();
});

app.get('/JSON', (req, res) => {
  res.status(200).json({
    data: [{ id: 1, email: "user1@example.com" }, { id: 2, email: "user2@example.com" }, { id: 3, email: "user3@example.com" }],
    mensaje: "Respuesta en formato JSON"
  });
});
app.get('/HTML', (req, res) => {
  res.status(200).send(`
    <html>
      <head>
        <title>Mi Aplicación</title>
      </head>
      <body>
        <h1>Bienvenido a mi aplicación</h1>
        <p>Este es un ejemplo de respuesta en formato HTML.</p>
      </body>
    </html>
  `);
});

app.get('/item/:id', (req, res) => {
  const itemId = req.params.id;
  res.send(`Devolviendo el ítem con ID: ${itemId}`);
});

app.get('/items', (req, res) => {
  const category = req.query.category;
  const price = req.query.price;
  res.send(`Categoría: ${category}, Precio: ${price}`);
});


/////////////////
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: `El recurso ${req.url} no existe en el servidor`
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
