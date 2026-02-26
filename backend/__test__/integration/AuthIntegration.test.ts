import 'dotenv/config';
import request from 'supertest';

jest.mock('../../infra/db/PrismaConnector', () => ({
    PrismaConnector: jest.fn().mockReturnValue({ isMocked: true })
}));
jest.mock('../../login/repositories/LoginRepository');
jest.mock('../../shared/HashService');

import server from '../../server';
import { LoginRepository } from '../../login/repositories/LoginRepository';
import { HashService } from '../../shared/HashService';

describe('Auth (Login) Integration Tests', () => {
    const app = server.getApp();

    const validCredentials = {
        email: 'cliente@incuca.com.br',
        password: 'seumamesapossuirtrespernaschamadasqualidadeprecobaixoevelocidadeelaseriacapenga'
    };

    it('should login successfully with valid credentials', async () => {
        (LoginRepository.prototype.findUser as jest.Mock).mockResolvedValue({
            id: 1,
            email: validCredentials.email,
            password: 'hashedPassword'
        });
        (HashService.prototype.compare as jest.Mock).mockResolvedValue(true);

        const response = await request(app)
            .post('/api/login')
            .send(validCredentials);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
        expect(response.body).toHaveProperty('user');
        expect(response.body.user.email).toBe(validCredentials.email);
    });

    it('should return 401 with invalid credentials', async () => {
        (LoginRepository.prototype.findUser as jest.Mock).mockResolvedValue(null);

        const response = await request(app)
            .post('/api/login')
            .send({
                email: 'wrong@email.com',
                password: 'wrongpassword'
            });

        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('error', 'Invalid credentials');
    });
});
