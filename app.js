const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(morgan('dev'));

// routers
const employeeRoutes = require('./routes/employeeRoutes');
const userRoutes = require('./routes/userRoutes');

app.use(express.json({ limit: '5mb' }));
app.use(express.static(`${__dirname}/public`));

// ROUTES
app.get('/', (req, res) =>
  res.status(200).json({ status: 'ok', message: 'Employee Management API' }),
);
app.use('/api/v1/emp', employeeRoutes);
app.use('/api/v1/user', userRoutes);

module.exports = app;
