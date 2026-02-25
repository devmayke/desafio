import { NextFunction, Request, Response } from "express"
import { IController } from "../interfaces/IController"

export function ExpressAdapter(controller: IController) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            return await controller.handle(req, res)
        } catch (error) {
            console.error(`[ExpressAdapter] Erro: ${error}`)
            res.status(500).json({ error: 'Internal Server Error' })
        }
    }
}   