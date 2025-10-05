// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./db');
const studentRoutes = require('./routes/studentRoutes');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware: Body parser to accept JSON data
app.use(express.json());

// Mount the router: All requests to /api/students will go to studentRoutes
app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});