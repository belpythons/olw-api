import * as lessonService from '../services/lessonService.js';

/**
 * GET /api/lessons/topic/:topicId
 */
export const getByTopic = async (req, res) => {
    try {
        const lessons = await lessonService.getLessonsByTopic(req.params.topicId);
        res.json(lessons);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * GET /api/lessons/:id
 */
export const getById = async (req, res) => {
    try {
        const userId = req.user?.id || null;
        const lesson = await lessonService.getLessonWithUserData(req.params.id, userId);
        res.json(lesson);
    } catch (error) {
        res.status(404).json({
            error: 'Not Found',
            message: error.message
        });
    }
};

/**
 * POST /api/lessons (Admin only)
 */
export const create = async (req, res) => {
    try {
        const { title, videoUrl, duration, topicId } = req.body;

        if (!title || !topicId) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Title and topicId are required'
            });
        }

        const lesson = await lessonService.createLesson({
            title, videoUrl, duration, topicId
        });
        res.status(201).json(lesson);
    } catch (error) {
        res.status(400).json({
            error: 'Creation Failed',
            message: error.message
        });
    }
};

/**
 * PUT /api/lessons/:id (Admin only)
 */
export const update = async (req, res) => {
    try {
        const { title, videoUrl, duration } = req.body;
        const lesson = await lessonService.updateLesson(req.params.id, {
            title, videoUrl, duration
        });
        res.json(lesson);
    } catch (error) {
        res.status(404).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * DELETE /api/lessons/:id (Admin only)
 */
export const remove = async (req, res) => {
    try {
        const result = await lessonService.deleteLesson(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(404).json({
            error: 'Delete Failed',
            message: error.message
        });
    }
};
