import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/authController.js';
import { authMiddleware } from '../middlewares/index.js';
import { validate } from '../middlewares/validateMiddleware.js';

export const router = Router();

// ── Public routes ──────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Validation: email must be valid, password min 8 chars, all sanitized
 */
router.post(
  '/register',
  [
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Email must be a valid email address')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  ],
  validate,
  authController.register
);

/**
 * POST /api/auth/login
 * Validation: email must be valid, password must not be empty
 */
router.post(
  '/login',
  [
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Email must be a valid email address')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required'),
  ],
  validate,
  authController.login
);

// ── Protected routes ───────────────────────────────────────────
router.get('/me', authMiddleware, authController.getProfile);
