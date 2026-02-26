import { UserEntity } from './../entity/UserEntity';
import { IUserRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { Name } from '../value-objects/Name';
import { Email } from '../value-objects/Email';
import { Password } from '../value-objects/Password';

import { HashService } from '../../shared/HashService';

export class UserService implements IService<User | null> {
    constructor(private repository: IUserRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const { name, email, password } = data
        const existingUser = await this.repository.findUser({ email })
        if (existingUser) {
            throw new Error("User with this email already exists")
        }

        // 1. Validate raw inputs using value objects
        const validName = new Name(name)
        const validEmail = new Email(email)
        const validPassword = new Password(password)

        // 2. Map to entity (with unhashed password for now? No, the entity takes the final strings)
        // Let's refine the entity to take strings and handle validation internally or via builder
        // For now, let's just hash and use the strings
        const hashedPassword = await new HashService().hash(validPassword.getValue())

        const user = await this.repository.createUser({
            name: validName.getValue(),
            email: validEmail.getValue(),
            password: hashedPassword
        })
        return user
    }
}