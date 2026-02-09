import request from 'supertest';
import { app } from '../app';

describe('Health E2E', () => {
  it('should return API health status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(
      expect.objectContaining({
        status: 'ok'
      })
    );
  });
});