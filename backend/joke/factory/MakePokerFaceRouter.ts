import { Router } from "express"
import { PokerFaceController } from "../controllers/PokerFaceController"
import PokerFaceRouter from "../routes/PokerFaceRouter"
import { PokerFaceService } from "../services/PokerFaceService"
import { PokerFaceRepository } from "../repositories/PokerFaceRepository"

export function MakePokerFaceRouter(): Router {
    const repository = new PokerFaceRepository(null)
    const service = new PokerFaceService(repository)
    const controller = new PokerFaceController(service)
    return new PokerFaceRouter(controller).router
}
