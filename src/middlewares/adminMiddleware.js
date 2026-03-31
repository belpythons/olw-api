/**
 * Admin Middleware - Checks if user has ADMIN role
 * Must be used AFTER authMiddleware
 */
export const adminMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            error: 'Unauthorized',
            message: 'Authentication required'
        });
    }

    if (req.user.role !== 'ADMIN') {
        return res.status(403).json({
            error: 'Forbidden',
            message: 'Admin access required'
        });
    }

    next();
};
