import { Router } from "express"
import { ExpressAdapter } from "../adapters/ExpressAdapter"
import { IController } from "../../shared/interfaces/IController"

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