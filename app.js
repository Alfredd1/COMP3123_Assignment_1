const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./db');

const app = express();

app.use(cors());
app.use(morgan('dev'));

// routers
const employeeRoutes = require('./routes/employeeRoutes');
const userRoutes = require('./routes/userRoutes');

app.use(express.json({ limit: '5mb' }));
app.use(express.static(`${__dirname}/public`));

// Ensure MongoDB is connected before handling API requests (serverless-safe).
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// ROUTES
app.get('/', (req, res) =>
  res.status(200).json({ status: 'ok', message: 'Employee Management API' }),
);
app.use('/api/v1/emp', employeeRoutes);
app.use('/api/v1/user', userRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Internal server error',
  });
});

module.exports = app;
