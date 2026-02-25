import { IRepository } from "./IRepository";

export interface IService{
    execute(data?: any): Promise<string>
}