import { IJokeRepository } from "../../shared/interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"

export class PokerFaceService implements IService<string> {
    constructor(private repository: IJokeRepository) {
    }
    async execute(): Promise<string> {
        const joke = ""

        return this.repository.getJoke()
    }
}