import { Router } from "express"
import { IController } from "../../shared/interfaces/IController"
import { ExpressAdapter } from "../../shared/adapters/ExpressAdapter"


export class UserRouter {
    router: Router

    constructor(private controller: IController, private middleware?: any) {
        this.router = Router()
    }


    listUser() {
        if (this.middleware) {
            return this.router.get(`/user/:id`, this.middleware, ExpressAdapter(this.controller))
        }
        return this.router.get(`/user/:id`, ExpressAdapter(this.controller))
    }
    updateUser() {
        if (this.middleware) {
            return this.router.put(`/user`, this.middleware, ExpressAdapter(this.controller))
        }
        return this.router.put(`/user`, ExpressAdapter(this.controller))
    }
    deleteUser() {
        if (this.middleware) {
            return this.router.delete(`/user/:id`, this.middleware, ExpressAdapter(this.controller))
        }
        return this.router.delete(`/user/:id`, ExpressAdapter(this.controller))
    }
    createUser() {
        return this.router.post(`/user`, ExpressAdapter(this.controller))
    }
}


export default UserRouter