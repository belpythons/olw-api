import * as authService from '../services/authService.js';
import * as apiResponse from '../lib/apiResponse.js';

/**
 * POST /api/auth/register
 * Validation is handled at the route level via express-validator.
 */
export const register = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await authService.register(email, password);
        return apiResponse.success(res, result, 'Registration successful', 201);
    } catch (error) {
        next(error);
    }
};

/**
 * POST /api/auth/login
 * Validation is handled at the route level via express-validator.
 */
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        return apiResponse.success(res, result, 'Login successful');
    } catch (error) {
        next(error);
    }
};

/**
 * GET /api/auth/me
 */
export const getProfile = async (req, res, next) => {
    try {
        const user = await authService.getProfile(req.user.id);
        return apiResponse.success(res, user, 'Profile retrieved successfully');
    } catch (error) {
        next(error);
    }
};
