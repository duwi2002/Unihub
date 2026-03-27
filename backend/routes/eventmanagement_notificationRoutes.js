import express from 'express';
import { getMyNotifications, markAsRead } from '../controllers/eventmanagement_notificationController.js';
import { protect } from '../middlewares/eventmanagement_authMiddleware.js';

const router = express.Router();

router.get('/', protect, getMyNotifications);
router.put('/:id/read', protect, markAsRead);

export default router;
