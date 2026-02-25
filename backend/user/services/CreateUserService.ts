import { IRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"

export class UserService implements IService {
    constructor(private repository: IRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const user = await this.repository.createUser(data)
        return user
    }
}