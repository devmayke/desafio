import { IJokeRepository } from "../../shared/interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { Translator } from "../../shared/services/Trancriber"
import { getJoke } from "./GetJoke"

export class PokerFaceService implements IService<string> {
    constructor(private repository?: IJokeRepository) {
    }
    async execute(): Promise<string> {
        console.log("Executando serviço de piada...")

        if (!this.repository) {
            throw new Error("Joke repository not provided");
        }

        const jokeData = await this.repository.getJoke();
        const jokeContent = jokeData.joke;

        return await Translator(jokeContent);
    }
}
