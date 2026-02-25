import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { IUserRepository } from "../interfaces/IRepository"

export class DeleteUserService implements IService<User | null> {
    constructor(private repository: IUserRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const { id } = data
        const user = await this.repository.deleteUser(id)
        return user
    }
}