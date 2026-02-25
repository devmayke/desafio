export interface IRepository{
    findJoker(): Promise<string>
}