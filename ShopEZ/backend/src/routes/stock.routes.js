import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { listStocks } from '../controllers/stock.controller.js';

export const stockRouter = Router();

stockRouter.get('/', requireAuth, listStocks);

