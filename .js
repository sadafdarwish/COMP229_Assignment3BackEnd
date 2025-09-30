import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './src/config/db.js';
import contactRoutes from './src/routes/contactRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Welcome message for screenshot
app.get('/', (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

// API routes
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  });
