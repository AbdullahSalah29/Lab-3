const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


const loggerMiddleware = require('./middlewares/loggerMiddleware');
app.use(loggerMiddleware);

const userRoutes = require('./routes/userRoutes');
app.use(userRoutes);

const todoRoutes = require('./routes/todoRoutes');
app.use(todoRoutes);


const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});