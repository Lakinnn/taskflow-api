
# TaskFlow API

A simple REST API foundation built using raw Node.js HTTP.

This project is part of my GDG Node.js learning journey.

## Technologies

- Node.js
- JavaScript ES Modules
- Built-in Node.js HTTP module
- Fetch API

## Requirements

- Node.js 24+
- npm
- Postman (for API testing)

## Installation

Clone the repository:

```bash
git clone https://github.com/Lakinnn/taskflow-api.git
```

Move into the project:

```bash
cd taskflow-api
```

Install dependencies (if any):

```bash
npm install
```

## Available Scripts

Start the server:

```bash
npm start
```

Start in development mode:

```bash
npm run dev
```

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /health | Server health |
| Any | Other paths | JSON 404 response |

## Fetch Todos

Run the public API fetch script:

```bash
node week1/labs/fetch-todos.js
```

## Server

The server listens on:

http://localhost:3000

## Environment

- Node.js: v24.15.0
- npm: 11.12.1
- Operating System: Windows 10

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── package.json
├── README.md
└── .gitignore
```

## Scope

This version uses the built-in Node.js HTTP module.
Express, databases, authentication and CRUD operations
are not included in Week 01.
