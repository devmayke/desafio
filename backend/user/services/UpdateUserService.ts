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

        // 1. Validate raw inputs
        const validName = new Name(name)
        const validEmail = new Email(email)
        const validPassword = new Password(password)

        // 2. Hash password
        const hashedPassword = await new HashService().hash(validPassword.getValue())

        // 3. Update only necessary fields
        const user = await this.repository.updateUser(Number(id), {
            name: validName.getValue(),
            email: validEmail.getValue(),
            password: hashedPassword
        })
        return user
    }
}