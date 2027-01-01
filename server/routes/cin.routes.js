import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { getCompanyByCin, getCompanyByName } from '../controllers/cin.controller.js';

const router = Router();
export const lookupLimiter = rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many lookup requests. Please try again shortly.' } });
router.get('/cin/:cin', lookupLimiter, getCompanyByCin);
router.get('/company', lookupLimiter, getCompanyByName);
export default router;
