import http from 'node:http';
import { parse } from 'node:url';
import dotenv from 'dotenv';
import { getUsers } from './routes/users';

dotenv.config();

const PORT = process.env.PORT || 4000;

const server = http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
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
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
