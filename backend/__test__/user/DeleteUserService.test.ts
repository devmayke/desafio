import { DeleteUserService } from '../../user/services/DeleteUserService';
import { IUserRepository } from '../../user/interfaces/IRepository';

describe('DeleteUserService', () => {
    let deleteUserService: DeleteUserService;
    let userRepositoryMock: jest.Mocked<IUserRepository>;

    beforeEach(() => {
        userRepositoryMock = {
            deleteUser: jest.fn(),
            createUser: jest.fn(),
            findUser: jest.fn(),
            updateUser: jest.fn(),
            listUser: jest.fn(),
        } as unknown as jest.Mocked<IUserRepository>;

        deleteUserService = new DeleteUserService(userRepositoryMock);
    });

    it('should delete a user successfully', async () => {
        const userId = 1;
        const mockDeletedUser = {
            id: userId,
            uuid: 'some-uuid',
            name: 'John Doe',
            email: 'john@example.com',
            password: 'hashedPassword123',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        userRepositoryMock.deleteUser.mockResolvedValue(mockDeletedUser);

        const result = await deleteUserService.execute({ id: userId });

        expect(userRepositoryMock.deleteUser).toHaveBeenCalledWith(userId);
        expect(result).toEqual(mockDeletedUser);
    });
});
