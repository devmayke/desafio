import { IJokeRepository } from "../../shared/interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { getJoke } from "./GetJoke"

export class PokerFaceService implements IService<string> {
    constructor(private repository: IJokeRepository) {
    }
    async execute(): Promise<string> {
        const { joke } = await getJoke()
        return joke
    }
}
