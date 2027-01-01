import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import cinRoutes, { lookupLimiter } from './routes/cin.routes.js';
import { getCompanyByCin } from './controllers/cin.controller.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();
const port = Number(process.env.PORT || 3001);
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api', cinRoutes);
app.get('/v1/company/:cin', lookupLimiter, getCompanyByCin);
app.use(notFoundHandler);
app.use(errorHandler);

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('MongoDB cache connected.'))
    .catch((error) => console.warn('MongoDB cache unavailable; continuing without cache:', error.message));
}

app.listen(port, () => console.log(`CIN Checker API listening on port ${port}.`));
