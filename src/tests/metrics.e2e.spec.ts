import request from 'supertest';
import { app } from '../app';

describe('Metrics E2E', () => {
  it('should expose prometheus metrics', async () => {
    const response = await request(app).get('/metrics');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('text/plain');
    expect(response.text.length).toBeGreaterThan(0);
  });
});