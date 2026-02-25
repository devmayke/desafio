import { Router } from "express"
import { IController } from "../../shared/interfaces/IController"
import { ExpressAdapter } from "../../shared/adapters/ExpressAdapter"


export class UserRouter {
    router: Router

    constructor(private controller: IController) {
        this.router = Router()
    }

 
    listUser(){
        return this.router.get(`/user/:id`, ExpressAdapter(this.controller))
    }
    updateUser(){
        return this.router.put(`/user`, ExpressAdapter(this.controller))
    }
     deleteUser(){
        return  this.router.delete(`/user/:id`, ExpressAdapter(this.controller))
     }  
     createUser(){
        return this.router.post(`/user`, ExpressAdapter(this.controller))
     }
}


export default UserRouter