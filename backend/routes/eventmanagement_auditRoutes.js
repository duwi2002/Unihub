import express from 'express';
import { getAuditLogs } from '../controllers/eventmanagement_auditController.js';
import { protect, admin } from '../middlewares/eventmanagement_authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getAuditLogs);

export default router;
