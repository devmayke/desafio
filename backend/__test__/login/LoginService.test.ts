import { LoginService } from '../../login/services/LoginService';
import { ILoginRepository } from '../../login/interfaces/IRepository';
import { HashService } from '../../shared/HashService';

jest.mock('../../shared/HashService');

describe('LoginService', () => {
    let loginService: LoginService;
    let loginRepositoryMock: jest.Mocked<ILoginRepository>;

    beforeEach(() => {
        loginRepositoryMock = {
            findUser: jest.fn(),
        };

        loginService = new LoginService(loginRepositoryMock);
    });

    it('should login successfully with valid credentials', async () => {
        const loginData = {
            email: 'john@example.com',
            password: 'password123',
        };

        const mockUser = {
            id: 1,
            email: 'john@example.com',
            password: 'hashedPassword123',
            name: 'John Doe',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        loginRepositoryMock.findUser.mockResolvedValue(mockUser as any);
        (HashService.prototype.compare as jest.Mock).mockResolvedValue(true);

        const result = await loginService.execute(loginData);

        expect(loginRepositoryMock.findUser).toHaveBeenCalledWith(loginData);
        expect(HashService.prototype.compare).toHaveBeenCalledWith(loginData.password, mockUser.password);
        expect(result).toEqual({
            user: { ...mockUser, password: null },
            token: expect.any(String)
        });
    });

    it('should return null if user is not found', async () => {
        loginRepositoryMock.findUser.mockResolvedValue(null);

        const result = await loginService.execute({ email: 'wrong@example.com', password: 'any' });

        expect(result).toBeNull();
    });

    it('should return null if password is invalid', async () => {
        const mockUser = {
            id: 1,
            email: 'john@example.com',
            password: 'hashedPassword123',
            name: 'John Doe',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        loginRepositoryMock.findUser.mockResolvedValue(mockUser as any);
        (HashService.prototype.compare as jest.Mock).mockResolvedValue(false);

        const result = await loginService.execute({ email: 'john@example.com', password: 'wrong' });

        expect(result).toBeNull();
    });
});
