import { Email } from "../value-objects/Email";
import { Name } from "../value-objects/Name";
import { Password } from "../value-objects/Password";

export class UserEntity {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: Date | undefined;
    updatedAt: Date | undefined;

    constructor(id: number, name: Name, email: Email, password: Password, createdAt?: Date, updatedAt?: Date) {
        this.id = id;
        this.name = name.getValue()
        this.email = email.getValue()
        this.password = password.getValue()
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}       