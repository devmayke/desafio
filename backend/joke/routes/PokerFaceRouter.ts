import { Router } from "express"
import { IController } from "../../shared/interfaces/IController"
import { ExpressAdapter } from "../../shared/adapters/ExpressAdapter"

export class PokerFaceRouter{
    router: Router

    constructor(private controller:IController){
        this.router = Router()
        this.routes()
     }

    routes(): Router{
        this.router.get("/poker-face", ExpressAdapter(this.controller))
        return this.router
    }
}


export default PokerFaceRouter