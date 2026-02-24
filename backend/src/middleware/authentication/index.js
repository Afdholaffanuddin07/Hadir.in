const { parse } = require("dotenv");
const { ResponseHandler, JwtService } = require("../../utils");
const { decode } = require("jsonwebtoken");

exports.auth = async (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if(!authHeader){
        return ResponseHandler.error(res, 'Authorization header is missing', null, 401);
    }

    const match = authHeader.match(/^Bearer (.+)$/);    
    if(!match){
        return ResponseHandler.error(res, 'Token format is invalid', null, 401);
    }
    const token = match[1];
    console.log("Token Match", token);

    try {
        const decoded = JwtService.verifyToken(token, process.env.JWT_SECRET);
        console.log(decoded);
        
        req.user = decoded;
        if(decoded.valid === false){
            return ResponseHandler.error(res, 'Invalid token', error, 401);
        }
        next();
    } catch (error) {
        console.error('Token verification error:', error);
        return ResponseHandler.error(res, 'Invalid token', error, 401);
    } 
}