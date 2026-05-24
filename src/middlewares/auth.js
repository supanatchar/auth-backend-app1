import createError from 'http-errors';
import { verifyToken } from '../utils/jwt.js';

export function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        throw createError(401, "Invalid credentials");
    }

    const token = authHeader.split(" ")[1]

    try{
        const payload = verifyToken(token);
        console.log(payload.userId);

        req.userId = payload.userId
        
    } catch {
        throw createError(403);
    }

    next();
}