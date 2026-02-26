import 'dotenv/config';
import request from 'supertest';

// IMPORTANT: jest.mock factories are hoisted before const/let declarations.
// Using a module-level object with `var` so it is hoisted and accessible
// inside the jest.mock factory closures.
var mockRepo = {
    findUser: jest.fn(),
    createUser: jest.fn(),
    updateUser: jest.fn(),
    deleteUser: jest.fn(),
    listUser: jest.fn(),
};

var mockLoginRepo = {
    findUser: jest.fn(),
};

var mockHash = {
    hash: jest.fn(),
    compare: jest.fn(),
};

jest.mock('../../infra/db/PrismaConnector', () => ({
    PrismaConnector: jest.fn().mockReturnValue({ isMocked: true })
}));

jest.mock('../../user/repositories/UserRepository', () => ({
    UserRepository: jest.fn().mockImplementation(() => mockRepo)
}));

jest.mock('../../login/repositories/LoginRepository', () => ({
    LoginRepository: jest.fn().mockImplementation(() => mockLoginRepo)
}));

jest.mock('../../shared/HashService', () => ({
    HashService: jest.fn().mockImplementation(() => mockHash)
}));

import server from '../../server';

describe('User CRUD Integration Tests', () => {
    const app = server.getApp();
    const createdUserId = 1;
    let authToken: string;

    const testUser = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
    };

    const adminCredentials = {
        email: 'admin@test.com',
        password: 'adminpassword'
    };

    beforeAll(async () => {
        mockHash.hash.mockResolvedValue('hashedPassword');
        mockHash.compare.mockResolvedValue(true);

        mockLoginRepo.findUser.mockResolvedValue({
            id: 99,
            email: adminCredentials.email,
            password: 'hashedAdminPassword'
        });

        const response = await request(app)
            .post('/api/login')
            .send(adminCredentials);

        authToken = response.body.token;
        console.log('[TEST] Login response status:', response.status);
        console.log('[TEST] authToken set:', authToken ? authToken.substring(0, 30) + '...' : 'UNDEFINED');
    });

    it('should create a new user', async () => {
        mockRepo.findUser.mockResolvedValue(null);
        mockRepo.createUser.mockResolvedValue({
            id: createdUserId,
            name: testUser.name,
            email: testUser.email,
            password: 'hashedPassword'
        });

        const response = await request(app)
            .post('/api/user')
            .send(testUser);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id');
        expect(response.body.email).toBe(testUser.email);
    });

    it('should list user by id', async () => {
        mockRepo.listUser.mockResolvedValue({
            id: createdUserId,
            name: testUser.name,
            email: testUser.email,
        });

        const response = await request(app)
            .get(`/api/user/${createdUserId}`)
            .set('Authorization', `Bearer ${authToken}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(createdUserId);
        expect(response.body.email).toBe(testUser.email);
    });

    it('should update user information', async () => {
        const updatedName = 'Updated Test User';

        mockRepo.updateUser.mockResolvedValue({
            id: createdUserId,
            name: updatedName,
            email: testUser.email,
            password: 'hashedPassword'
        });
        mockRepo.listUser.mockResolvedValue({
            id: createdUserId,
            name: updatedName,
            email: testUser.email,
        });

        const response = await request(app)
            .put('/api/user')
            .set('Authorization', `Bearer ${authToken}`)
            .send({
                id: createdUserId,
                name: updatedName,
                email: testUser.email,
                password: testUser.password
            });

        expect(response.status).toBe(200);

        const listResponse = await request(app)
            .get(`/api/user/${createdUserId}`)
            .set('Authorization', `Bearer ${authToken}`);

        expect(listResponse.body.name).toBe(updatedName);
    });

    it('should delete user', async () => {
        mockRepo.deleteUser.mockResolvedValue({
            id: createdUserId
        });
        mockRepo.listUser.mockResolvedValue(null);

        const response = await request(app)
            .delete(`/api/user/${createdUserId}`)
            .set('Authorization', `Bearer ${authToken}`);

        expect(response.status).toBe(200);

        const listResponse = await request(app)
            .get(`/api/user/${createdUserId}`)
            .set('Authorization', `Bearer ${authToken}`);

        expect(listResponse.status).toBe(404);
    });
});
