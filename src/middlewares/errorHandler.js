import multer from 'multer';
import { Prisma } from '@prisma/client';

/**
 * Centralized Error Handler Middleware
 *
 * Catches all errors thrown by controllers, multer, prisma, etc.
 * and returns a standardized JSON response.
 */
const errorHandler = (err, _req, res, _next) => {
  console.error('[ErrorHandler]', err.message || err);

  // ── Multer Errors (file upload) ──────────────────────────────
  if (err instanceof multer.MulterError) {
    const multerMessages = {
      LIMIT_FILE_SIZE: 'File size exceeds the maximum limit of 5MB.',
      LIMIT_FILE_COUNT: 'Too many files uploaded.',
      LIMIT_UNEXPECTED_FILE: 'Unexpected file field.',
    };

    return res.status(400).json({
      success: false,
      message: multerMessages[err.code] || `Upload error: ${err.message}`,
    });
  }

  // ── Multer file-filter error (custom Error thrown in fileFilter) ─
  if (err.message && err.message.includes('File type not allowed')) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ── Prisma Known Errors ──────────────────────────────────────
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002': // Unique constraint violation
        return res.status(409).json({
          success: false,
          message: 'A record with this data already exists.',
        });
      case 'P2025': // Record not found
        return res.status(404).json({
          success: false,
          message: 'The requested record was not found.',
        });
      default:
        return res.status(400).json({
          success: false,
          message: `Database error: ${err.message}`,
        });
    }
  }

  // ── Prisma Validation Errors ─────────────────────────────────
  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      success: false,
      message: 'Invalid data provided to the database.',
    });
  }

  // ── Generic / Unknown Errors ─────────────────────────────────
  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Something went wrong'
      : err.message || 'Internal Server Error';

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export { errorHandler };
