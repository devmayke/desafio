import { IUserRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"


export class ListUserService implements IService<User | null> {
    constructor(private repository: IUserRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const { id } = data
        const user = await this.repository.listUser(id)
        return user
    }
}
