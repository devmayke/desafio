import 'dotenv/config';

jest.mock('../../infra/db/PrismaConnector', () => ({
    PrismaConnector: jest.fn().mockReturnValue({ isMocked: true })
}));
jest.mock('../../user/repositories/UserRepository');
jest.mock('../../login/repositories/LoginRepository');

import { UserRepository } from '../../user/repositories/UserRepository';

describe('Mock Sanity Check', () => {
    it('should have listUser on prototype', () => {
        const repo = new UserRepository();
        console.log('[MOCK] UserRepository instance methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(repo)));
        console.log('[MOCK] listUser type:', typeof repo.listUser);
        console.log('[MOCK] deleteUser type:', typeof repo.deleteUser);

        const mockFn = jest.fn().mockResolvedValue({ id: 1 });
        (UserRepository.prototype.listUser as jest.Mock) = mockFn;

        const repo2 = new UserRepository();
        console.log('[MOCK] post-set listUser type:', typeof repo2.listUser);

        return repo2.listUser(1).then((result: any) => {
            console.log('[MOCK] listUser result:', result);
        });
    });
});
