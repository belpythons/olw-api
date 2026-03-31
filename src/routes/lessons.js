import { Router } from 'express';
import * as lessonController from '../controllers/lessonController.js';
import { authMiddleware, optionalAuthMiddleware, adminMiddleware } from '../middlewares/index.js';

export const router = Router();

// Public routes - GET only (optional auth for user-specific data)
router.get('/topic/:topicId', lessonController.getByTopic);
router.get('/:id', optionalAuthMiddleware, lessonController.getById);

// Admin routes - require auth + admin role
router.post('/', authMiddleware, adminMiddleware, lessonController.create);
router.put('/:id', authMiddleware, adminMiddleware, lessonController.update);
router.delete('/:id', authMiddleware, adminMiddleware, lessonController.remove);
