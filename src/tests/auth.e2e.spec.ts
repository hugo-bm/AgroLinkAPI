import request from 'supertest';
import { app } from '../app';

describe('Auth E2E', () => {
  it('should login successfully', async () => {
    await request(app)
      .post('/api/v1/supplier')
      .send({
        name: 'Agro Test',
        cnpj: '12345678000195',
        password: 'abc123',
        description: 'Valid description here',
        contact: {},
        address: {
          street: 'Main',
          shortDescription: 'Farm',
          city: 'São Paulo',
          state: 'SP'
        }
      });

    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({
        cnpj: '12345678000195',
        password: 'abc123'
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('accessToken');
    expect(response.body).toHaveProperty('refreshToken');
  });

  it('should fail with invalid credentials', async () => {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({
        cnpj: '00000000000000',
        password: 'wrong'
      });

    expect(response.status).toBe(401);
  });
});