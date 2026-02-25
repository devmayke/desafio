export interface IController {
    handle(request: any, response: any): Promise<void>
}