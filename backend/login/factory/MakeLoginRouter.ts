import { Router } from "express"
import { LoginRepository } from "../repositories/LoginRepository"
import { LoginService } from "../services/LoginService"
import { LoginController } from "../controllers/LoginController"
import LoginRouter from "../routes/LoginRouter"


export function MakeLoginRouter():Router {
    const repository = new LoginRepository()
    const service = new LoginService(repository)
    const controller = new LoginController(service)
    const {router} = new LoginRouter(controller)
    return router
}   