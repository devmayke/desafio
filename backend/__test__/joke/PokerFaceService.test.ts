import { PokerFaceService } from '../../joke/services/PokerFaceService';
import { IJokeRepository } from '../../shared/interfaces/IRepository';
import { Translator } from '../../shared/services/Trancriber';

jest.mock('../../shared/services/Trancriber');

describe('PokerFaceService', () => {
    let pokerFaceService: PokerFaceService;
    let jokeRepositoryMock: jest.Mocked<IJokeRepository>;

    beforeEach(() => {
        jokeRepositoryMock = {
            getJoke: jest.fn(),
        } as unknown as jest.Mocked<IJokeRepository>;

        pokerFaceService = new PokerFaceService(jokeRepositoryMock);
    });

    it('should return a joke successfully', async () => {
        const mockJoke = 'Why did the chicken cross the road? To get to the other side!';
        jokeRepositoryMock.getJoke.mockResolvedValue({ joke: mockJoke });
        (Translator as jest.Mock).mockResolvedValue(mockJoke);

        const result = await pokerFaceService.execute();

        expect(jokeRepositoryMock.getJoke).toHaveBeenCalled();
        expect(result).toBe(mockJoke);
    });

    it('should handle repository errors', async () => {
        jokeRepositoryMock.getJoke.mockRejectedValue(new Error('API Error'));

        await expect(pokerFaceService.execute()).rejects.toThrow('API Error');
    });
});
