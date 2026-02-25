import { IJokeRepository } from "../../shared/interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"
import { Translator } from "../../shared/services/Trancriber"
import { getJoke } from "./GetJoke"

export class PokerFaceService implements IService<string> {
    constructor(private repository?: IJokeRepository) {
    }
    async execute(): Promise<string> {
        console.log("Executando serviço de piada...")

        let joke  = await getJoke()
        joke = joke.joke
  
        return await Translator(joke)
    }
}
    