import { Request, Response, NextFunction } from 'express';
import { JWTService } from '../JWTService';

export class AuthMiddleware {
    private jwtService: JWTService;

    constructor() {
        this.jwtService = new JWTService();
    }

    handle = (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const parts = authHeader.split(' ');

        if (parts.length !== 2) {
            return res.status(401).json({ error: 'Token error' });
        }

        const [scheme, token] = parts;

        if (!/^Bearer$/i.test(scheme || '')) {
            return res.status(401).json({ error: 'Token malformatted' });
        }

        const decoded = this.jwtService.verifyToken(token || '');

        if (!decoded) {
            return res.status(401).json({ error: 'Token invalid' });
        }

        req.body = req.body ?? {};
        req.body.userId = decoded.id;
        return next();
    };
}
