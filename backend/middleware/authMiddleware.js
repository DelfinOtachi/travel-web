const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
        //  req.user = { id: decoded.userId }; // decoded contains { userId: ... }

        req.user = decoded; // Attach decoded user information to req.user
        next();
    } catch (err) {
        console.error('Token verification failed:', err.message); // ADD this for debugging
        return res.status(400).json({ message: 'Invalid token.' });
    }
};

module.exports = authMiddleware;