import { IRepository } from "../../shared/interfaces/IRepository";

export class PokerFaceRepository implements IRepository {
    constructor(private db: any) {
    }
    async getJoke(): Promise<string> {
        return ""
    }
}   