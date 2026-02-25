import { PrismaClient, User } from "@prisma/client";
import { IRepository } from "../interfaces/IRepository";

export class UserRepository implements IRepository {
    constructor(private db?: PrismaClient) {
    }
     async findUser(data: any): Promise<User | null> {
        if (!this.db) {
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.findUnique({ where: { email: data.email } })
        return user
    }

    async createUser(data: any): Promise<User> {
        if (!this.db) {
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.create({ data });
        return user
    }
}   