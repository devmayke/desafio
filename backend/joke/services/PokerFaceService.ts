import { IRepository } from "../interfaces/IRepository"
import { IService } from "../interfaces/IService"

export class PokerFaceService implements IService {
    constructor(private repository: IRepository) {
    }
    async execute(): Promise<string> {
        const joke = ""

        return this.repository.getJoke()
    }
}