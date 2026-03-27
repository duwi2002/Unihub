import express from 'express';
import { getAtRiskEvents } from '../controllers/eventmanagement_riskController.js';
import { protect, admin } from '../middlewares/eventmanagement_authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getAtRiskEvents);

export default router;
