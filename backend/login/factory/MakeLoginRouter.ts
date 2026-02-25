import { Router } from "express"
import { LoginRepository } from "../repositories/LoginRepository"
import { LoginService } from "../services/LoginService"
import { LoginController } from "../controllers/LoginController"
import LoginRouter from "../routes/LoginRouter"
import { PrismaConnector } from "../../infra/db/PrismaConnector"


export function MakeLoginRouter():Router {
    const db = PrismaConnector()
    const repository = new LoginRepository(db)
    const service = new LoginService(repository)
    const controller = new LoginController(service)
    const {router} = new LoginRouter(controller)
    return router
}   