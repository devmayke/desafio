import jwt from 'jsonwebtoken';

export class JWTService {
    private readonly secret = process.env.JWT_SECRET || 'your-default-secret';
    private readonly expiresIn = '1h';

    generateToken(payload: object): string {
        return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
    }

    verifyToken(token: string): any {
        try {
            return jwt.verify(token, this.secret);
        } catch (error) {
            return null;
        }
    }
}
