import { Router } from "express"
import { IController } from "../../shared/interfaces/IController"
import { ExpressAdapter } from "../../shared/adapters/ExpressAdapter"

export class PokerFaceRouter{
    router: Router

    constructor(private controller:IController){
        this.router = Router()
        this.routes("poker-face")
     }

    routes(route:string): Router{        
        return this.router.get(`/${route}`, ExpressAdapter(this.controller))
    }
}


export default PokerFaceRouter