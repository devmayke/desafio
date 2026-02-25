import { Router } from "express"
import { PokerFaceController } from "../controllers/PokerFaceController"
import { PokerFaceRepository } from "../repositories/PokerFaceRepository"
import PokerFaceRouter from "../routes/PokerFaceRouter"
import { PokerFaceService } from "../services/PokerFaceService"

export function MakePokerFaceRouter():Router {

    const repository = new PokerFaceRepository()
    const service = new PokerFaceService(repository)
    const controller = new PokerFaceController(service)
    const {router} = new PokerFaceRouter(controller)

    return router
}   