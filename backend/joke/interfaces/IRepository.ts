export interface IRepository{
    getJoke(): Promise<string>
}