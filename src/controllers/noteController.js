import * as noteService from '../services/noteService.js';

/**
 * GET /api/notes
 */
export const getAll = async (req, res) => {
    try {
        const notes = await noteService.getUserNotes(req.user.id);
        res.json(notes);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * GET /api/notes/lesson/:lessonId
 */
export const getByLesson = async (req, res) => {
    try {
        const notes = await noteService.getNotesByLesson(
            req.user.id,
            req.params.lessonId
        );
        res.json(notes);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * POST /api/notes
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

        const note = await noteService.createNote(req.user.id, lessonId, content);
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({
            error: 'Creation Failed',
            message: error.message
        });
    }
};

/**
 * PUT /api/notes/:id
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

        const note = await noteService.updateNote(
            req.params.id,
            req.user.id,
            content
        );
        res.json(note);
    } catch (error) {
        res.status(error.message.includes('authorized') ? 403 : 404).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * DELETE /api/notes/:id
 */
export const remove = async (req, res) => {
    try {
        const result = await noteService.deleteNote(req.params.id, req.user.id);
        res.json(result);
    } catch (error) {
        res.status(error.message.includes('authorized') ? 403 : 404).json({
            error: 'Delete Failed',
            message: error.message
        });
    }
};
