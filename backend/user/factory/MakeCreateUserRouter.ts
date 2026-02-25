import { Router } from "express"
import { UserRepository } from "../repositories/UserRepository"
import { UserService } from "../services/CreateUserService"
import { CreateUserController } from "../controllers/CreateUserController"

import { PrismaConnector } from "../../infra/db/PrismaConnector"
import UserRouter from "../routes/UserRouter"


export function MakeCreateUserRouter():Router {
    const db = PrismaConnector()
    const repository = new UserRepository(db)
    const service = new UserService(repository)
    const controller = new CreateUserController(service)
    const router = new UserRouter(controller).createUser()
    return router
}   