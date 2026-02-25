export interface IService<T = any> {
    execute(data?: any): Promise<T>
}