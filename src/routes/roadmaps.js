import { Router } from 'express';
import * as roadmapController from '../controllers/roadmapController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/index.js';

export const router = Router();

// Public routes - GET only
router.get('/', roadmapController.getAll);
router.get('/:id', roadmapController.getById);

// Admin routes - require auth + admin role
router.post('/', authMiddleware, adminMiddleware, roadmapController.create);
router.put('/:id', authMiddleware, adminMiddleware, roadmapController.update);
router.delete('/:id', authMiddleware, adminMiddleware, roadmapController.remove);
