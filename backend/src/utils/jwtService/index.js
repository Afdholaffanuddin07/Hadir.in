const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../../config/env");

class JwtService {
    static generateToken = (payload) => {
        console.log("ini isi generateToken ", payload, JWT_SECRET, JWT_EXPIRES_IN);
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        
    }

    static verifyToken = (token) => {
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            return { valid: true, data: decoded };
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                return { valid: false, error: 'EXPIRED' };
            }
            return { valid: false, error: 'INVALID' };
        }
    }
}

module.exports = JwtService;