import { User } from "@prisma/client";

export interface IService{
    execute(data?: any): Promise<User | null>
}