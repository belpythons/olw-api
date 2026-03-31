import * as progressService from '../services/progressService.js';

/**
 * GET /api/progress
 */
export const getAll = async (req, res) => {
    try {
        const progress = await progressService.getAllProgress(req.user.id);
        res.json(progress);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * GET /api/progress/roadmap/:roadmapId
 */
export const getByRoadmap = async (req, res) => {
    try {
        const progress = await progressService.getProgressByRoadmap(
            req.user.id,
            req.params.roadmapId
        );
        res.json(progress);
    } catch (error) {
        res.status(404).json({
            error: 'Not Found',
            message: error.message
        });
    }
};

/**
 * POST /api/progress/complete
 */
export const markComplete = async (req, res) => {
    try {
        const { lessonId } = req.body;

        if (!lessonId) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'lessonId is required'
            });
        }

        const progress = await progressService.markLessonComplete(
            req.user.id,
            lessonId
        );
        res.json(progress);
    } catch (error) {
        res.status(400).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * POST /api/progress/incomplete
 */
export const markIncomplete = async (req, res) => {
    try {
        const { lessonId } = req.body;

        if (!lessonId) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'lessonId is required'
            });
        }

        const progress = await progressService.markLessonIncomplete(
            req.user.id,
            lessonId
        );
        res.json(progress);
    } catch (error) {
        res.status(400).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};
