import * as searchService from '../services/searchService.js';

/**
 * GET /api/search?q=query
 * Search notes (user's own) and lesson titles (public)
 * For "Mengingat Diri" feature
 */
export const search = async (req, res) => {
    try {
        const { q } = req.query;
        const userId = req.user?.id || null;

        const results = await searchService.globalSearch(q, userId);
        res.json(results);
    } catch (error) {
        res.status(400).json({
            error: 'Search Failed',
            message: error.message
        });
    }
};
