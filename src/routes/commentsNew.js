import { Router } from 'express';
import * as commentController from '../controllers/commentController.js';
import { authMiddleware } from '../middlewares/index.js';

export const router = Router();

// Public route - GET comments
router.get('/lesson/:lessonId', commentController.getByLesson);

// Protected routes - require authentication
router.post('/', authMiddleware, commentController.create);
router.put('/:id', authMiddleware, commentController.update);
router.delete('/:id', authMiddleware, commentController.remove);
