import { Router } from 'express';
import * as progressController from '../controllers/progressController.js';
import { authMiddleware } from '../middlewares/index.js';

export const router = Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', progressController.getAll);
router.get('/roadmap/:roadmapId', progressController.getByRoadmap);
router.post('/complete', progressController.markComplete);
router.post('/incomplete', progressController.markIncomplete);
