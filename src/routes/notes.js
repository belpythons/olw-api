import { Router } from 'express';
import * as noteController from '../controllers/noteController.js';
import { authMiddleware } from '../middlewares/index.js';

export const router = Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', noteController.getAll);
router.get('/lesson/:lessonId', noteController.getByLesson);
router.post('/', noteController.create);
router.put('/:id', noteController.update);
router.delete('/:id', noteController.remove);
