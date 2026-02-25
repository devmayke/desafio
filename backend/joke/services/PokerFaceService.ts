import { IRepository } from "../../shared/interfaces/IRepository"
import { IService } from "../../shared/interfaces/IService"

export class PokerFaceService implements IService {
    constructor(private repository: IRepository) {
    }
    async execute(): Promise<string> {
        const joke = ""

        return this.repository.getJoke()
    }
}