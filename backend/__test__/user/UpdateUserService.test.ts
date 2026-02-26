import { UpdateUserService } from '../../user/services/UpdateUserService';
import { IUserRepository } from '../../user/interfaces/IRepository';

describe('UpdateUserService', () => {
    let updateUserService: UpdateUserService;
    let userRepositoryMock: jest.Mocked<IUserRepository>;

    beforeEach(() => {
        userRepositoryMock = {
            updateUser: jest.fn(),
            createUser: jest.fn(),
            findUser: jest.fn(),
            deleteUser: jest.fn(),
            listUser: jest.fn(),
        } as unknown as jest.Mocked<IUserRepository>;

        updateUserService = new UpdateUserService(userRepositoryMock);
    });

    it('should update a user successfully', async () => {
        const updateData = {
            id: 1,
            name: 'John Updated',
            email: 'john.updated@example.com',
            password: 'newpassword123',
        };

        const mockUpdatedUser = {
            id: 1,
            uuid: 'some-uuid',
            name: 'John Updated',
            email: 'john.updated@example.com',
            password: 'newpassword123',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        userRepositoryMock.updateUser.mockResolvedValue(mockUpdatedUser);

        const result = await updateUserService.execute(updateData);

        expect(userRepositoryMock.updateUser).toHaveBeenCalled();
        expect(result).toEqual(mockUpdatedUser);
    });
});
