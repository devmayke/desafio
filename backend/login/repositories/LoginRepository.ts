import { IRepository } from "../../shared/interfaces/IRepository";

export class LoginRepository implements IRepository {
    constructor(private db?: any) {
    }
    async getJoke(): Promise<string> {
        return ""
    }
}   