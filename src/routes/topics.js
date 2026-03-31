import { Router } from 'express';
import * as topicController from '../controllers/topicController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/index.js';

export const router = Router();

// Public routes - GET only
router.get('/roadmap/:roadmapId', topicController.getByRoadmap);
router.get('/:id', topicController.getById);

// Admin routes - require auth + admin role
router.post('/', authMiddleware, adminMiddleware, topicController.create);
router.put('/:id', authMiddleware, adminMiddleware, topicController.update);
router.delete('/:id', authMiddleware, adminMiddleware, topicController.remove);
