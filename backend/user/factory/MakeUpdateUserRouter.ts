import { Router } from "express"
import { UserRepository } from "../repositories/UserRepository"
import { UpdateUserService } from "../services/UpdateUserService"
import { UpdateUserController } from "../controllers/UpdateUserController"

import { PrismaConnector } from "../../infra/db/PrismaConnector"
import UserRouter from "../routes/UserRouter"


import { AuthMiddleware } from "../../shared/middlewares/AuthMiddleware"

export function MakeUpdateUserRouter(): Router {
    const db = PrismaConnector()
    const repository = new UserRepository(db)
    const service = new UpdateUserService(repository)
    const controller = new UpdateUserController(service)
    const authMiddleware = new AuthMiddleware()
    const router = new UserRouter(controller, authMiddleware.handle).updateUser()
    return router
}
