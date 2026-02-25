import { Router } from "express"
import { PokerFaceController } from "../controllers/PokerFaceController"
import { PokerFaceRepository } from "../repositories/PokerFaceRepository"
import PokerFaceRouter from "../routes/PokerFaceRouter"
import { PokerFaceService } from "../services/PokerFaceService"
import { PrismaConnector } from "../../infra/db/PrismaConnector"

export function MakePokerFaceRouter(): Router {
    const db = PrismaConnector()
    const repository = new PokerFaceRepository(db)
    const service = new PokerFaceService(repository)
    const controller = new PokerFaceController(service)
    const router = new PokerFaceRouter(controller).routes("poker-face")

    return router
}   