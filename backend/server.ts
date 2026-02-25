import Express from 'express'   
import PokerFaceRouter from './joke/routes/PokerFaceRouter'
import {  MakePokerFaceRouter } from './joke/factory/MakePokerFaceRouter'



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

    }


    private listen(port: number): void {
        this.app.listen(port, () => {
            console.log(`[Server] iniciado na porta ${port}`)
        })
    }
}

export default new Server()