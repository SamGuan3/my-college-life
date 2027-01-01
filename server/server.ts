import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB, getDBStatus } from './config/db.ts';
import messageRoutes from './routes/messageRoutes.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.disable('x-powered-by');
app.set('trust proxy', 1);

connectDB();

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean)
  : [];

app.use(cors({
  origin: allowedOrigins.length > 0 ? allowedOrigins : true
}));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

app.use('/api/messages', messageRoutes);

app.get('/api/health', (_req, res) => {
  const database = getDBStatus();

  res.status(database.state === 'connected' ? 200 : 503).json({
    success: database.state === 'connected',
    service: 'my-college-life-api',
    database,
    timestamp: new Date().toISOString()
  });
});

app.get('/', (_req, res) => {
  res.send('Server is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
