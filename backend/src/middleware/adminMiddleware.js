const adminMiddleware = (req, res, next) => {

    // Check whether user is an admin
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Admin only.'
        });
    }

    // Allow admin to continue
    next();
};

module.exports = adminMiddleware;