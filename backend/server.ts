import Express from 'express'   
import {  MakePokerFaceRouter } from './joke/factory/MakePokerFaceRouter'
import { MakeLoginRouter } from './login/factory/MakeLoginRouter'
import { MakeCreateUserRouter } from './user/factory/MakeUserRouter'


class Server{

    private app: Express.Application

    constructor(){
        this.app = Express()
        this.app.use(Express.json())
    }

    public start(port: number): void{
        this.routes()
        this.listen(port)
    }

    private routes(){
        console.log("[Server] configurando rotas...")    
        this.app.use("/api", MakePokerFaceRouter())
        this.app.use("/api", MakeLoginRouter())
        this.app.use("/api", MakeCreateUserRouter())

    }


    private listen(port: number): void {
        this.app.listen(port, () => {
            console.log(`[Server] iniciado na porta ${port}`)
        })
    }
}

export default new Server()