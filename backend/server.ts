import Express from 'express'   



class Server{

    private app: Express.Application

    constructor(){
        this.app = Express()
        this.app.use(Express.json())
    }

    public start(port: number): void{
        this.app.listen(port)
    }


    public listen(port: number): void {
        this.app.listen(port, () => {
            console.log(`[Server] iniciado na porta ${port}`)
        })
    }
}

export default new Server()