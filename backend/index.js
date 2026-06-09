import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Sample API Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    message: 'Backend server is running smoothly!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`[server] Server is running on port ${PORT}`);
  console.log(`[server] Health check: http://localhost:${PORT}/api/health`);
});
