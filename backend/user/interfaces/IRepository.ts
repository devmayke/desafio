import { User } from "@prisma/client";

export interface IUserRepository {
    findUser(data: any): Promise<User | null>
    createUser(data: any): Promise<User>
    updateUser(id: number, data: User): Promise<User>
    deleteUser(id: number): Promise<User>
    listUser(id: number): Promise<User | null>
}