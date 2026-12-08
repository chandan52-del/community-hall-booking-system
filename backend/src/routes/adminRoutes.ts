import { Router } from 'express';
import { getAdminStats, getCalendarFeed } from '../controllers/adminController.js';
import { authenticate, optionalAuthenticate, requireRole } from '../middleware/auth.js';

const router = Router();

// Public / client calendar feed (anonymized for public; full details for authenticated ADMIN)
router.get('/calendar', optionalAuthenticate, getCalendarFeed);

// Protected Admin Overview Statistics
router.get('/stats', authenticate, requireRole('ADMIN'), getAdminStats);

export default router;
