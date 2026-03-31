import { Router } from 'express';
import { body, param } from 'express-validator';
import * as submissionController from '../controllers/submissionController.js';
import { authMiddleware, adminMiddleware, upload } from '../middlewares/index.js';
import { validate } from '../middlewares/validateMiddleware.js';

export const router = Router();

// ── All routes require authentication ──────────────────────────
router.use(authMiddleware);

/**
 * POST /api/submissions
 * Create a new submission with file upload
 */
router.post(
  '/',
  upload.single('file'),
  [
    body('lessonId')
      .notEmpty().withMessage('lessonId is required')
      .isInt({ min: 1 }).withMessage('lessonId must be a positive integer'),
    body('note')
      .optional()
      .trim()
      .isLength({ max: 1000 }).withMessage('Note must not exceed 1000 characters')
      .escape(),
  ],
  validate,
  submissionController.create
);

/**
 * GET /api/submissions/my
 * Get all submissions for the current user
 */
router.get('/my', submissionController.getMySubmissions);

/**
 * GET /api/submissions/lesson/:lessonId
 * Get all submissions for a lesson (admin only)
 */
router.get(
  '/lesson/:lessonId',
  adminMiddleware,
  [
    param('lessonId')
      .isInt({ min: 1 }).withMessage('lessonId must be a positive integer'),
  ],
  validate,
  submissionController.getByLesson
);

/**
 * GET /api/submissions/:id
 * Get a single submission
 */
router.get(
  '/:id',
  [
    param('id')
      .isInt({ min: 1 }).withMessage('id must be a positive integer'),
  ],
  validate,
  submissionController.getById
);

/**
 * PATCH /api/submissions/:id/review
 * Admin reviews a submission
 */
router.patch(
  '/:id/review',
  adminMiddleware,
  [
    param('id')
      .isInt({ min: 1 }).withMessage('id must be a positive integer'),
    body('status')
      .notEmpty().withMessage('status is required')
      .isIn(['PENDING', 'REVIEWED', 'REJECTED', 'PASSED'])
      .withMessage('status must be one of: PENDING, REVIEWED, REJECTED, PASSED'),
  ],
  validate,
  submissionController.review
);
