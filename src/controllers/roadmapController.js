import * as roadmapService from '../services/roadmapService.js';

/**
 * GET /api/roadmaps
 */
export const getAll = async (req, res) => {
    try {
        const roadmaps = await roadmapService.getAllRoadmaps();
        res.json(roadmaps);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * GET /api/roadmaps/:id
 */
export const getById = async (req, res) => {
    try {
        const roadmap = await roadmapService.getRoadmapById(req.params.id);
        res.json(roadmap);
    } catch (error) {
        res.status(404).json({
            error: 'Not Found',
            message: error.message
        });
    }
};

/**
 * POST /api/roadmaps (Admin only)
 */
export const create = async (req, res) => {
    try {
        const { title, description, coverImage } = req.body;

        if (!title) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Title is required'
            });
        }

        const roadmap = await roadmapService.createRoadmap({
            title, description, coverImage
        });
        res.status(201).json(roadmap);
    } catch (error) {
        res.status(400).json({
            error: 'Creation Failed',
            message: error.message
        });
    }
};

/**
 * PUT /api/roadmaps/:id (Admin only)
 */
export const update = async (req, res) => {
    try {
        const { title, description, coverImage } = req.body;
        const roadmap = await roadmapService.updateRoadmap(req.params.id, {
            title, description, coverImage
        });
        res.json(roadmap);
    } catch (error) {
        res.status(404).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * DELETE /api/roadmaps/:id (Admin only)
 */
export const remove = async (req, res) => {
    try {
        const result = await roadmapService.deleteRoadmap(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(404).json({
            error: 'Delete Failed',
            message: error.message
        });
    }
};
