export interface IJokeRepository {
    getJoke(): Promise<string>
}