import { ILoginRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { HashService } from "../../shared/HashService"
import { JWTService } from "../../shared/JWTService"

export class LoginService implements IService<{ user: User, token: string } | null> {
    constructor(private repository: ILoginRepository) {
    }
    async execute(data: any): Promise<{ user: User, token: string } | null> {
        const user = await this.repository.findUser(data)
        if (!user || !user.password) return null
        const isPasswordValid = await new HashService().compare(data.password, user.password)
        if (!isPasswordValid) return null

        const token = new JWTService().generateToken({ id: user.id, email: user.email })

        const userWithoutPassword = { ...user };
        userWithoutPassword.password = null;

        return { user: userWithoutPassword as User, token }
    }
}