import { User } from "@prisma/client";

export interface IRepository{
    findUser(data:any): Promise<User | null>
    createUser(data:any): Promise<User>
}