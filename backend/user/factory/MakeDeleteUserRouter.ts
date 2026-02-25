import { Router } from "express"
import { UserRepository } from "../repositories/UserRepository"
import { PrismaConnector } from "../../infra/db/PrismaConnector"
import UserRouter from "../routes/UserRouter"
import { DeleteUserController } from "../controllers/DeleteUserController"
import { DeleteUserService } from "../services/DeleteUserService"


import { AuthMiddleware } from "../../shared/middlewares/AuthMiddleware"

export function MakeDeleteUserRouter(): Router {
    const db = PrismaConnector()
    const repository = new UserRepository(db)
    const service = new DeleteUserService(repository)
    const controller = new DeleteUserController(service)
    const authMiddleware = new AuthMiddleware()
    const router = new UserRouter(controller, authMiddleware.handle).deleteUser()
    return router
}