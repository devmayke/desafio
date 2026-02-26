import 'dotenv/config'
import Express from 'express'
import cors from 'cors'
import { MakePokerFaceRouter } from './joke/factory/MakePokerFaceRouter'
import { MakeLoginRouter } from './login/factory/MakeLoginRouter'
import { MakeCreateUserRouter } from './user/factory/MakeCreateUserRouter'
import { MakeListUserRouter } from './user/factory/MakeListUserRouter'
import { MakeUpdateUserRouter } from './user/factory/MakeUpdateUserRouter'
import { MakeDeleteUserRouter } from './user/factory/MakeDeleteUserRouter'

class Server {

    private app: Express.Application

    constructor() {
        this.app = Express()
        this.app.use(cors())
        this.app.use(Express.json())
        this.routes()
    }

    public getApp(): Express.Application {
        return this.app
    }

    public start(port: number): void {
        this.listen(port)
    }

    private routes() {
        console.log("[Server] configurando rotas...")
        this.app.use("/api", MakePokerFaceRouter())
        this.app.use("/api", MakeLoginRouter())
        this.app.use("/api", MakeCreateUserRouter())
        this.app.use("/api", MakeListUserRouter())
        this.app.use("/api", MakeUpdateUserRouter())
        this.app.use("/api", MakeDeleteUserRouter())
    }


    private listen(port: number): void {
        this.app.listen(port, () => {
            console.log(`[Server] iniciado na porta ${port}`)
        })
    }
}

export default new Server()