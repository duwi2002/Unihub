import express from 'express';
import { getDashboardAnalytics, markAttendance } from '../controllers/eventmanagement_analyticsController.js';
import { protect, admin } from '../middlewares/eventmanagement_authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getDashboardAnalytics);
router.put('/attendance/:registrationId', protect, admin, markAttendance);

export default router;
