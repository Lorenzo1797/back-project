const express = require('express');
const database = require('./config/database');
const bodyParser = require('body-parser');
require('dotenv').config();
const port=process.env.PORT || 3000;
const routes = require('./router/routes');



const app = express();
app.use(bodyParser.json());

app.use('/api/v1/',routes);
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${process.env.PORT}`);
  database();
});
