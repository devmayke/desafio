import 'dotenv/config';
import request from 'supertest';

jest.mock('../../infra/db/PrismaConnector', () => ({
    PrismaConnector: jest.fn().mockReturnValue({ isMocked: true })
}));
jest.mock('../../user/repositories/UserRepository');
jest.mock('../../login/repositories/LoginRepository');
jest.mock('../../shared/HashService');

import server from '../../server';
import { UserRepository } from '../../user/repositories/UserRepository';
import { JWTService } from '../../shared/JWTService';

describe('Diagnostic: List User Route', () => {
    const app = server.getApp();

    it('should trace list route', async () => {
        const token = new JWTService().generateToken({ id: 99, email: 'admin@test.com' });

        (UserRepository.prototype.listUser as jest.Mock).mockImplementation(async (id: any) => {
            console.log('[DIAG] listUser called with id:', id);
            return { id: 1, name: 'Test', email: 'test@test.com' };
        });

        const response = await request(app)
            .get('/api/user/1')
            .set('Authorization', `Bearer ${token}`);

        console.log('[DIAG] Status:', response.status);
        console.log('[DIAG] Body:', JSON.stringify(response.body));

        expect(true).toBe(true);
    });

    it('should test route WITHOUT auth to confirm routing works', async () => {
        (UserRepository.prototype.listUser as jest.Mock).mockImplementation(async (id: any) => {
            console.log('[DIAG-NOAUTH] listUser called with id:', id);
            return { id: 1, name: 'Test', email: 'test@test.com' };
        });

        // Try without auth first to see if we get 401 (confirms route exists/middleware runs)
        const response = await request(app)
            .get('/api/user/1');

        console.log('[DIAG-NOAUTH] Status:', response.status, '(should be 401)');
        console.log('[DIAG-NOAUTH] Body:', JSON.stringify(response.body));

        expect(true).toBe(true);
    });
});
