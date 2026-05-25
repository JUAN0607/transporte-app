const express = require('express');
const path = require('path');
const ridesRouter = require('./routes/rides.routes');
const usersRouter = require('./routes/users.routes.js');

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/rides', ridesRouter);
app.use('/api/users', usersRouter);
app.use('/users', usersRouter);

app.listen(PORT, () => {
    console.log(`Servidor activo en: http://localhost:${PORT}`);
});