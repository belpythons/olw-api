import * as topicService from '../services/topicService.js';

/**
 * GET /api/topics/roadmap/:roadmapId
 */
export const getByRoadmap = async (req, res) => {
    try {
        const topics = await topicService.getTopicsByRoadmap(req.params.roadmapId);
        res.json(topics);
    } catch (error) {
        res.status(500).json({
            error: 'Server Error',
            message: error.message
        });
    }
};

/**
 * GET /api/topics/:id
 */
export const getById = async (req, res) => {
    try {
        const topic = await topicService.getTopicById(req.params.id);
        res.json(topic);
    } catch (error) {
        res.status(404).json({
            error: 'Not Found',
            message: error.message
        });
    }
};

/**
 * POST /api/topics (Admin only)
 */
export const create = async (req, res) => {
    try {
        const { title, roadmapId } = req.body;

        if (!title || !roadmapId) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Title and roadmapId are required'
            });
        }

        const topic = await topicService.createTopic({ title, roadmapId });
        res.status(201).json(topic);
    } catch (error) {
        res.status(400).json({
            error: 'Creation Failed',
            message: error.message
        });
    }
};

/**
 * PUT /api/topics/:id (Admin only)
 */
export const update = async (req, res) => {
    try {
        const { title } = req.body;
        const topic = await topicService.updateTopic(req.params.id, { title });
        res.json(topic);
    } catch (error) {
        res.status(404).json({
            error: 'Update Failed',
            message: error.message
        });
    }
};

/**
 * DELETE /api/topics/:id (Admin only)
 */
export const remove = async (req, res) => {
    try {
        const result = await topicService.deleteTopic(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(404).json({
            error: 'Delete Failed',
            message: error.message
        });
    }
};
