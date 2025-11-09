import http from 'node:http';
import { parse } from 'node:url';
import dotenv from 'dotenv';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  isValidUUID,
  User,
} from './routes/users';
import { parseRequestBody } from './utils/parse-request-body';
import { extractUserId } from './utils/extract-user-id';

dotenv.config();

const PORT = process.env.PORT || 4000;

export function createServer(): http.Server {
  return http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
    const parsedUrl = parse(req.url || '', true);
    const path = parsedUrl.pathname;
    const method = req.method;

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    if (path === '/api/users' && method === 'GET') {
      try {
        const users = await getUsers();
        res.writeHead(200);
        res.end(JSON.stringify(users));
      } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
      return;
    }

    if (path?.startsWith('/api/users/') && method === 'GET') {
      const userId = extractUserId(path || '');
      if (!userId) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Not found' }));
        return;
      }

      if (!isValidUUID(userId)) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'userId is invalid (not uuid)' }));
        return;
      }

      try {
        const user = await getUserById(userId);
        if (!user) {
          res.writeHead(404);
          res.end(JSON.stringify({ error: 'Record with id === userId does not exist' }));
          return;
        }
        res.writeHead(200);
        res.end(JSON.stringify(user));
      } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
      return;
    }

    if (path === '/api/users' && method === 'POST') {
      try {
        const body = await parseRequestBody(req);
        const { username, age, hobbies } = body as {
          username: string;
          age: number;
          hobbies: string[];
        };

        if (!username || age === undefined || !Array.isArray(hobbies)) {
          res.writeHead(400);
          res.end(
            JSON.stringify({
              error: 'Request body does not contain required fields',
            })
          );
          return;
        }

        if (typeof username !== 'string' || typeof age !== 'number' || !Array.isArray(hobbies)) {
          res.writeHead(400);
          res.end(
            JSON.stringify({
              error: 'Request body does not contain required fields',
            })
          );
          return;
        }

        const newUser = await createUser({ username, age, hobbies });
        res.writeHead(201);
        res.end(JSON.stringify(newUser));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid request body' }));
      }
      return;
    }

    if (path?.startsWith('/api/users/') && method === 'PUT') {
      const userId = extractUserId(path || '');
      if (!userId) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Not found' }));
        return;
      }

      if (!isValidUUID(userId)) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'userId is invalid (not uuid)' }));
        return;
      }

      try {
        const body = await parseRequestBody(req);
        const updatedUser = await updateUser(userId, body as Partial<Omit<User, 'id'>>);

        if (!updatedUser) {
          res.writeHead(404);
          res.end(JSON.stringify({ error: 'Record with id === userId does not exist' }));
          return;
        }

        res.writeHead(200);
        res.end(JSON.stringify(updatedUser));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid request body' }));
      }
      return;
    }

    if (path?.startsWith('/api/users/') && method === 'DELETE') {
      const userId = extractUserId(path || '');
      if (!userId) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Not found' }));
        return;
      }

      if (!isValidUUID(userId)) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'userId is invalid (not uuid)' }));
        return;
      }

      const deleted = await deleteUser(userId);

      if (!deleted) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Record with id === userId does not exist' }));
        return;
      }

      res.writeHead(204);
      res.end();
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  });
}

const server = createServer();

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}
