import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import { authenticate } from './middleware/authMiddleware.js';
import { requireRole } from './middleware/requireRole.js';

dotenv.config(); // ✅ now using import-based dotenv

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ You only need to call cors() once.
// Remove duplicate app.use(cors())
app.use(
  cors({
    origin: 'http://localhost:5173', // React app’s URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true, // if using cookies or tokens
  })
);

// Routes
app.use('/api/users', userRoutes);

// Protected Route Example
app.get('/api/dashboard', authenticate, requireRole('admin'), (req, res) => {
  res.json({ message: 'Welcome Admin!', user: req.user });
});

// Start server
app.listen(port, process.env.HOST || 'localhost', () =>
  console.log(
    `✅ Server running at http://${process.env.HOST || 'localhost'}:${port}`
  )
);
