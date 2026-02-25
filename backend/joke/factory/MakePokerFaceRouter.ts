import { Router } from "express"
import { PokerFaceController } from "../controllers/PokerFaceController"
import PokerFaceRouter from "../routes/PokerFaceRouter"
import { PokerFaceService } from "../services/PokerFaceService"

export function MakePokerFaceRouter(): Router {
    const service = new PokerFaceService()
    const controller = new PokerFaceController(service)
   return  new PokerFaceRouter(controller).router
}
