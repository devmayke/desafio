import { IJokeRepository } from "../../shared/interfaces/IRepository";

export class PokerFaceRepository implements IJokeRepository {
    constructor(private db: any) {
    }
    async getJoke(): Promise<string> {
        const response = await fetch("https://api.chucknorris.io/jokes/random")
        const data = await response.json()
        return data.value
    }
}   