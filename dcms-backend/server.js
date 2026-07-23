const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const claimRoutes = require('./routes/claimRoutes');

const app = express();

// Middlewares
app.use(cors()); // Next.js Frontend ke sath CORS allow karne ke liye
app.use(express.json());

// Routes
app.use('/api/claims', claimRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('State Life DCMS Node.js Backend is Running...');
});

const PORT = process.env.PORT || 5000;

// Database Sync & Server Launch
sequelize.sync({ alter: true })
  .then(() => {
    console.log('PostgreSQL Database Synced Successfully via Sequelize!');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to Database:', err);
  });