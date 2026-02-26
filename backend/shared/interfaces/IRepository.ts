export interface IJokeRepository {
    getJoke(): Promise<{ joke: string }>
}