import { IController } from "../interfaces/IController"
import { IService } from "../interfaces/IService"

export class PokerFaceController implements IController {
    private service: IService

    constructor(service: IService) {
        this.service = service
    }

    async handle(request: any, response: any): Promise<void> {
        try {
            const joke = await this.service.execute()
            response.json({ joke })
        } catch (error) {
            response.status(500).json({ error: 'Erro ao obter a piada' })
        }
    }
}   