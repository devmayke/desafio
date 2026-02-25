import { PrismaClient, User } from "@prisma/client";
import { IUserRepository } from "../interfaces/IRepository";

export class UserRepository implements IUserRepository {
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
        // Remove id if it's 0 or null to let Prisma handle autoincrement
        const { id, ...createData } = data;
        const user = await this.db.user.create({ data: createData });
        return user
    }
    async updateUser(id: number, data: any): Promise<User> {
        if (!this.db) {
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.update({
            where: { id: Number(id) },
            data
        });
        return user
    }
    async deleteUser(id: number): Promise<User> {
        if (!this.db) {
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.delete({ where: { id: Number(id) } });
        return user
    }
    async listUser(id: number): Promise<User | null> {
        if (!this.db) {
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.findUnique({ where: { id: Number(id) } })
        return user
    }
}      