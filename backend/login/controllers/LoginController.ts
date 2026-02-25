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
            const user = await this.service.execute(request.body)
            if (!user) {
                return response.status(404).json({ error: 'User not found' })
            }
            return response.json(user)
        } catch (error) {
            console.error('Error in LoginController:', error)
            return response.status(500).json({ error: 'Erro ao realizar login' })
        }
    }
}   