import { UserService } from '../../user/services/CreateUserService';
import { IUserRepository } from '../../user/interfaces/IRepository';
import { HashService } from '../../shared/HashService';

jest.mock('../../shared/HashService');

describe('CreateUserService', () => {
    let userService: UserService;
    let userRepositoryMock: jest.Mocked<IUserRepository>;

    beforeEach(() => {
        userRepositoryMock = {
            createUser: jest.fn(),
            findUser: jest.fn(),
            updateUser: jest.fn(),
            deleteUser: jest.fn(),
            listUser: jest.fn(),
        } as unknown as jest.Mocked<IUserRepository>;

        userService = new UserService(userRepositoryMock);
    });

    it('should create a user successfully', async () => {
        const userData = {
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
        };

        const mockHashedPassword = 'hashedPassword123';
        (HashService.prototype.hash as jest.Mock).mockResolvedValue(mockHashedPassword);

        const mockCreatedUser = {
            id: 1,
            uuid: 'some-uuid',
            name: 'John Doe',
            email: 'john@example.com',
            password: mockHashedPassword,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        userRepositoryMock.createUser.mockResolvedValue(mockCreatedUser as any);

        const result = await userService.execute(userData);

        expect(HashService.prototype.hash).toHaveBeenCalledWith(userData.password);
        expect(userRepositoryMock.createUser).toHaveBeenCalled();
        expect(result).toEqual(mockCreatedUser);
    });
});
