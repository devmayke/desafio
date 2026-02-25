import { IController } from "../../shared/interfaces/IController"
import { IService } from "../../shared/interfaces/IService"


export class LoginController implements IController {
    private service: IService

    constructor(service: IService) {
        this.service = service
    }

    async handle(request: any, response: any): Promise<any> {
        try {
            console.log('Request body:', request.body)
            const result = await this.service.execute(request.body)
            if (!result) {
                return response.status(401).json({ error: 'Invalid credentials' })
            }
            return response.json(result)
        } catch (error) {
            console.error('Error in LoginController:', error)
            return response.status(500).json({ error: 'Erro ao realizar login' })
        }
    }
}   