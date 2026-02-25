import { IRepository } from "../interfaces/IRepository";

export class PokerFaceRepository implements IRepository {
    async getJoke(): Promise<string> {
        return ""
    }
}   