# CRUD API

A RESTful API for managing users, built with Node.js and TypeScript.

## Requirements

- Node.js 24.10.0 or higher

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```
PORT=4000
```

## Running the Application

### Development Mode

Run the application in development mode with hot-reload:
```bash
npm run start:dev
```

This uses `ts-node-dev` to automatically restart the server when files change.

### Production Mode

Build and run the application in production mode:
```bash
npm run start:prod
```

This will:
1. Compile TypeScript to JavaScript
2. Run the compiled application from the `dist` directory

## Available Scripts

- `npm run start:dev` - Start development server with hot-reload
- `npm run start:prod` - Build and start production server
- `npm run build` - Compile TypeScript to JavaScript
- `npm run lint` - Run ESLint to check code quality
- `npm run format` - Format code with Prettier

## API Endpoints

### GET /api/users

Get all users.

**Response:**
- Status: `200 OK`
- Body: Array of user objects

**Example:**
```bash
curl http://localhost:4000/api/users
```

## Project Structure

```
crud-api/
├── src/
│   ├── index.ts          # Main server file
│   └── routes/
│       └── users.ts      # User routes and business logic
├── dist/                 # Compiled JavaScript (generated)
├── .env.example          # Example environment variables
├── .gitignore           # Git ignore rules
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project dependencies and scripts
└── README.md            # This file
```

## Technologies

- **Node.js** - Runtime environment
- **TypeScript** - Programming language
- **dotenv** - Environment variable management
- **uuid** - Unique identifier generation
