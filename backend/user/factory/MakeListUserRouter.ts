import { Router } from "express"
import { UserRepository } from "../repositories/UserRepository"
import { ListUserService } from "../services/ListUserService"
import { ListUserController } from "../controllers/ListUserController"

import { PrismaConnector } from "../../infra/db/PrismaConnector"
import UserRouter from "../routes/UserRouter"


import { AuthMiddleware } from "../../shared/middlewares/AuthMiddleware"

export function MakeListUserRouter(): Router {
    const db = PrismaConnector()
    const repository = new UserRepository(db)
    const service = new ListUserService(repository)
    const controller = new ListUserController(service)
    const authMiddleware = new AuthMiddleware()
    const router = new UserRouter(controller, authMiddleware.handle).listUser()
    return router
}
