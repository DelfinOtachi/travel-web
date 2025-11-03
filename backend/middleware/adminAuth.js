const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const token = req.headers['authorization'] ? req.headers['authorization'].split(' ')[1] : null;

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');

        // Check if the decoded token contains the 'admin' role
        if (decoded.role === 'admin') {
            next(); // Continue to the next middleware or route handler
        } else {
            return res.status(403).json({ message: 'Admins only' });
        }
    } catch (err) {
        console.error('Token verification failed:', err.message);
        return res.status(400).json({ message: 'Invalid token.' });
    }
};