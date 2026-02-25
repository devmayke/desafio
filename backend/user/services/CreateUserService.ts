import { UserEntity } from './../entity/UserEntity';
import { IUserRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { Name } from '../value-objects/Name';
import { Email } from '../value-objects/Email';
import { Password } from '../value-objects/Password';

import bcrypt from "bcrypt"
import { HashService } from '../../shared/HashService';

export class UserService implements IService<User | null> {
    constructor(private repository: IUserRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const { name, email, password } = data
        const hashedPassword = await new HashService().hash(password)
        const userEntity = new UserEntity(0, new Name(name), new Email(email), new Password(hashedPassword))
        const user = await this.repository.createUser(userEntity)
        return user
    }
}