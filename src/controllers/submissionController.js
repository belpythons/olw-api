import * as submissionService from '../services/submissionService.js';
import * as apiResponse from '../lib/apiResponse.js';

/**
 * POST /api/submissions
 * Create a new submission (file upload via multer)
 */
export const create = async (req, res, next) => {
  try {
    if (!req.file) {
      return apiResponse.error(res, 'File is required', 400);
    }

    const userId = req.user.id;
    const lessonId = parseInt(req.body.lessonId, 10);
    const fileUrl = `/uploads/${req.file.filename}`;
    const note = req.body.note || null;

    const submission = await submissionService.create(userId, lessonId, fileUrl, note);
    return apiResponse.success(res, submission, 'Submission created successfully', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/submissions/my
 * Get current user's submissions
 */
export const getMySubmissions = async (req, res, next) => {
  try {
    const submissions = await submissionService.getByUser(req.user.id);
    return apiResponse.success(res, submissions, 'Submissions retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/submissions/lesson/:lessonId
 * Get all submissions for a lesson (admin only)
 */
export const getByLesson = async (req, res, next) => {
  try {
    const lessonId = parseInt(req.params.lessonId, 10);
    const submissions = await submissionService.getByLesson(lessonId);
    return apiResponse.success(res, submissions, 'Submissions retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/submissions/:id
 * Get a single submission by ID
 */
export const getById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const submission = await submissionService.getById(id);

    // Only allow the owner or admin to view
    if (submission.user.id !== req.user.id && req.user.role !== 'ADMIN') {
      return apiResponse.error(res, 'Forbidden: you can only view your own submissions', 403);
    }

    return apiResponse.success(res, submission, 'Submission retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/submissions/:id/review
 * Update submission status (admin only)
 */
export const review = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { status } = req.body;

    const submission = await submissionService.updateStatus(id, status);
    return apiResponse.success(res, submission, 'Submission reviewed successfully');
  } catch (err) {
    next(err);
  }
};
