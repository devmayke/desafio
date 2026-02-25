import { Router } from "express"
import { IController } from "../../shared/interfaces/IController"
import { ExpressAdapter } from "../../shared/adapters/ExpressAdapter"

export class PokerFaceRouter{
    router: Router

    constructor(private controller:IController){
        this.router = Router()
     }

    routes(route:string): Router{
        this.router.get(`/${route}`, ExpressAdapter(this.controller))
        return this.router
    }
}


export default PokerFaceRouter