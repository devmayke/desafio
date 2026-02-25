import { User } from "@prisma/client";

export interface ILoginRepository {
    findUser(data: any): Promise<User | null>
}