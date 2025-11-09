import request from 'supertest';
import { createServer } from './index';
import { v4 as uuidv4 } from 'uuid';

describe('API Tests', () => {
  let server: ReturnType<typeof createServer>;
  let createdUserId: string;

  beforeAll(() => {
    server = createServer();
  });

  afterAll((done) => {
    if (server.listening) {
      server.close(done);
    } else {
      done();
    }
  });

  describe('Full CRUD cycle', () => {
    test('GET /api/users should return an array (may be empty or populated)', async () => {
      const response = await request(server).get('/api/users');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    test('POST /api/users should create a new user', async () => {
      const newUser = {
        username: 'TestUser',
        age: 25,
        hobbies: ['reading', 'coding'],
      };

      const response = await request(server).post('/api/users').send(newUser);
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.username).toBe(newUser.username);
      expect(response.body.age).toBe(newUser.age);
      expect(response.body.hobbies).toEqual(newUser.hobbies);
      createdUserId = response.body.id;
    });

    test('GET /api/users/{userId} should return the created user', async () => {
      const response = await request(server).get(`/api/users/${createdUserId}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(createdUserId);
      expect(response.body.username).toBe('TestUser');
    });

    test('PUT /api/users/{userId} should update the user', async () => {
      const updateData = {
        username: 'UpdatedUser',
        age: 30,
        hobbies: ['swimming', 'traveling'],
      };

      const response = await request(server).put(`/api/users/${createdUserId}`).send(updateData);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(createdUserId);
      expect(response.body.username).toBe(updateData.username);
      expect(response.body.age).toBe(updateData.age);
      expect(response.body.hobbies).toEqual(updateData.hobbies);
    });

    test('DELETE /api/users/{userId} should delete the user', async () => {
      const response = await request(server).delete(`/api/users/${createdUserId}`);
      expect(response.status).toBe(204);
    });

    test('GET /api/users/{userId} should return 404 for deleted user', async () => {
      const response = await request(server).get(`/api/users/${createdUserId}`);
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Record with id === userId does not exist');
    });
  });

  describe('Invalid UUID and validation errors', () => {
    test('GET /api/users/{userId} with invalid UUID should return 400', async () => {
      const response = await request(server).get('/api/users/invalid-uuid');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('userId is invalid (not uuid)');
    });

    test('PUT /api/users/{userId} with invalid UUID should return 400', async () => {
      const response = await request(server)
        .put('/api/users/invalid-uuid')
        .send({ username: 'Test', age: 25, hobbies: [] });
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('userId is invalid (not uuid)');
    });

    test('DELETE /api/users/{userId} with invalid UUID should return 400', async () => {
      const response = await request(server).delete('/api/users/invalid-uuid');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('userId is invalid (not uuid)');
    });

    test('POST /api/users with missing required fields should return 400', async () => {
      const response = await request(server).post('/api/users').send({ username: 'Test' }); // Missing age and hobbies
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Request body does not contain required fields');
    });

    test('POST /api/users with invalid field types should return 400', async () => {
      const response = await request(server)
        .post('/api/users')
        .send({ username: 123, age: '25', hobbies: 'not-array' });
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Request body does not contain required fields');
    });
  });

  describe('Operations on non-existent records', () => {
    let nonExistentId: string;

    beforeEach(() => {
      nonExistentId = uuidv4();
    });

    test('GET /api/users/{userId} with non-existent ID should return 404', async () => {
      const response = await request(server).get(`/api/users/${nonExistentId}`);
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Record with id === userId does not exist');
    });

    test('PUT /api/users/{userId} with non-existent ID should return 404', async () => {
      const response = await request(server)
        .put(`/api/users/${nonExistentId}`)
        .send({ username: 'Test', age: 25, hobbies: ['coding'] });
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Record with id === userId does not exist');
    });

    test('DELETE /api/users/{userId} with non-existent ID should return 404', async () => {
      const response = await request(server).delete(`/api/users/${nonExistentId}`);
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Record with id === userId does not exist');
    });
  });
});
