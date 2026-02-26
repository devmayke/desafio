import { UserEntity } from './../entity/UserEntity';
import { IUserRepository } from "../interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { User } from "@prisma/client"
import { Name } from '../value-objects/Name';
import { Email } from '../value-objects/Email';
import { Password } from '../value-objects/Password';
import { HashService } from '../../shared/HashService';

export class UpdateUserService implements IService<User | null> {
    constructor(private repository: IUserRepository) {
    }
    async execute(data: any): Promise<User | null> {
        const { id, name, email, password } = data
        const validPassword = new Password(password)
        const hashedPassword = await new HashService().hash(validPassword.getValue())
        const userEntity = new UserEntity(id, new Name(name), new Email(email), new Password(hashedPassword)) as User
        const user = await this.repository.updateUser(id, userEntity)
        return user
    }
}