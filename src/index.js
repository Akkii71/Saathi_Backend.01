const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const communityRoutes = require('./routes/communityRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/community', communityRoutes);
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicines', medicineRoutes);

// Simple health check route
app.get('/', (req, res) => {
  res.send('Saathi Backend is running successfully!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
