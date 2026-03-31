import * as commentService from '../services/commentService.js';

/**
 * GET /api/comments/lesson/:lessonId (Public)
 */
export const getByLesson = async (req, res) => {
    try {
        const comments = await commentService.getCommentsByLesson(req.params.lessonId);
        res.json(comments);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * POST /api/comments (Auth required)
 */
export const create = async (req, res) => {
    try {
        const { lessonId, content } = req.body;

        if (!lessonId || !content) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'lessonId and content are required'
            });
        }

        const comment = await commentService.createComment(
            req.user.id,
            lessonId,
            content
        );
        res.status(201).json(comment);
    } catch (error) {
        res.status(400).json({
            error: 'Creation Failed',
            message: error.message
        });
    }
};

/**
 * PUT /api/comments/:id (Auth required - owner only)
 */
export const update = async (req, res) => {
    try {
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'content is required'
            });
        }

        const comment = await commentService.updateComment(
            req.params.id,
            req.user.id,
            content
        );
        res.json(comment);
    } catch (error) {
        res.status(error.message.includes('authorized') ? 403 : 404).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * DELETE /api/comments/:id (Auth required - owner or admin)
 */
export const remove = async (req, res) => {
    try {
        const isAdmin = req.user.role === 'ADMIN';
        const result = await commentService.deleteComment(
            req.params.id,
            req.user.id,
            isAdmin
        );
        res.json(result);
    } catch (error) {
        res.status(error.message.includes('authorized') ? 403 : 404).json({
            error: 'Delete Failed',
            message: error.message
        });
    }
};
