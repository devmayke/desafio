import { ListUserService } from '../../user/services/ListUserService';
import { IUserRepository } from '../../user/interfaces/IRepository';

describe('ListUserService', () => {
    let listUserService: ListUserService;
    let userRepositoryMock: jest.Mocked<IUserRepository>;

    beforeEach(() => {
        userRepositoryMock = {
            listUser: jest.fn(),
            createUser: jest.fn(),
            findUser: jest.fn(),
            updateUser: jest.fn(),
            deleteUser: jest.fn(),
        } as unknown as jest.Mocked<IUserRepository>;

        listUserService = new ListUserService(userRepositoryMock);
    });

    it('should list a user successfully', async () => {
        const userId = 1;
        const mockUser = {
            id: userId,
            uuid: 'some-uuid',
            name: 'John Doe',
            email: 'john@example.com',
            password: 'hashedPassword123',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        userRepositoryMock.listUser.mockResolvedValue(mockUser);

        const result = await listUserService.execute({ id: userId });

        expect(userRepositoryMock.listUser).toHaveBeenCalledWith(userId);
        expect(result).toEqual(mockUser);
    });

    it('should return null if user is not found', async () => {
        const userId = 999;
        userRepositoryMock.listUser.mockResolvedValue(null);

        const result = await listUserService.execute({ id: userId });

        expect(userRepositoryMock.listUser).toHaveBeenCalledWith(userId);
        expect(result).toBeNull();
    });
});
