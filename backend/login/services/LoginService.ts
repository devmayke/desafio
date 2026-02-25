import { ILoginRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { HashService } from "../../shared/HashService"

export class LoginService implements IService<User | null> {
    constructor(private repository: ILoginRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const user = await this.repository.findUser(data)
        if (!user || !user.password) return null
        const isPasswordValid = await new HashService().compare(data.password, user.password)
        if (!isPasswordValid) return null

        return user
    }
}