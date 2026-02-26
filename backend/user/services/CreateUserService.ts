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
        const validPassword = new Password(password)
        const hashedPassword = await new HashService().hash(validPassword.getValue())
        const userEntity = new UserEntity(0, new Name(name), new Email(email), new Password(hashedPassword))
        delete userEntity.id
        const user = await this.repository.createUser(userEntity)
        return user
    }
}