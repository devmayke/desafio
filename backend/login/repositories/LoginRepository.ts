import { PrismaClient, User } from "@prisma/client";
import { ILoginRepository } from "../interfaces/IRepository";

export class LoginRepository implements ILoginRepository {
    constructor(private db?: PrismaClient) {
    }
    async findUser(data: any): Promise<User | null> {
        console.log("[LoginRepository] findUser called with data:", data);
        if (!this.db) {
            console.error("[LoginRepository] connection not provided");
            throw new Error("Database connection not provided");
        }
        const user = await this.db.user.findUnique({ where: { email: data.email } });
        return user
    }
}   