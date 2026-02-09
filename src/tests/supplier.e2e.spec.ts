import request from 'supertest';
import { app } from '../app';

describe('Supplier E2E', () => {
  let token: string;

  beforeEach(async () => {
    await request(app).post('/api/v1/supplier').send({
      name: 'Supplier Test',
      cnpj: '98765432000198',
      password: 'abc123',
      description: 'Supplier description',
      contact: {},
      address: {
        street: 'Farm Road',
        shortDescription: 'Farm',
        city: 'Campinas',
        state: 'SP'
      }
    });

    const login = await request(app)
      .post('/api/v1/auth/login')
      .send({
        cnpj: '98765432000198',
        password: 'abc123'
      });

    token = login.body.accessToken;
  });

  it('should get supplier by id', async () => {
    const list = await request(app)
      .get('/api/v1/supplier/search')
      .query({ term: 'Supplier' });

    const supplierId = list.body.data[0]._id;

    const response = await request(app)
      .get(`/api/v1/supplier/${supplierId}`);

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Supplier Test');
  });

  it('should update supplier successfully (200)', async () => {
    const response = await request(app)
      .patch('/api/v1/supplier')
      .set('Authorization', `Bearer ${token}`)
      .send({
        description: 'Updated description'
      });

    expect(response.status).toBe(200);
    expect(response.body.description).toBe('Updated description');
  });

  it('should return 401 if no token is provided', async () => {
    const response = await request(app)
      .patch('/api/v1/supplier')
      .send({
        description: 'Updated description'
      });

    expect(response.status).toBe(401);
  });

  it('should return 401 if token is invalid', async () => {
    const response = await request(app)
      .patch('/api/v1/supplier')
      .set('Authorization', 'Bearer invalid-token')
      .send({
        description: 'Updated description'
      });

    expect(response.status).toBe(401);
  });

  it('should return 400 if body is invalid', async () => {
    const response = await request(app)
      .patch('/api/v1/supplier')
      .set('Authorization', `Bearer ${token}`)
      .send({
        description: '' // inválido segundo Zod
      });
    expect(response.status).toBe(400);
  });

  it('should deactivate supplier', async () => {
    const list = await request(app)
      .get('/api/v1/supplier/search')
      .query({ term: 'Supplier' });

    const supplierId = list.body.data[0]._id;

    const response = await request(app)
      .delete('/api/v1/supplier')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(204);
  });
});