import 'dotenv/config';
import request from 'supertest';
import server from '../../server';

describe('Joke (PokerFace) Integration Tests', () => {
    const app = server.getApp();

    it('should return a translated joke', async () => {
        const response = await request(app).get('/api/poker-face');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('joke');
        expect(typeof response.body.joke).toBe('string');
        // Since we are using a real API/translator, we just check if it's not empty
        expect(response.body.joke.length).toBeGreaterThan(0);
    });
});
