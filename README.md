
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



## Week 02 — CLI Task Manager

The TaskFlow CLI is a local command-line utility that manages tasks using asynchronous JSON file operations. It shares a consistent task structure that can later inform the API Task model.

### Task structure

Each task contains:

- `id`: Unique task identifier.
- `title`: Task description.
- `status`: `todo`, `in-progress`, or `done`.
- `priority`: `low`, `medium`, or `high`.
- `createdAt`: Task creation timestamp.

### Available commands

Add a task:

```cmd
npm run cli -- add "Write report"
```

Add a high-priority task:

```cmd
npm run cli -- add "Study Node.js" high
```

List all tasks:

```cmd
npm run cli -- list
```

Filter by status:

```cmd
npm run cli -- list todo
npm run cli -- list in-progress
npm run cli -- list done
```

Display a page of filtered tasks:

```cmd
npm run cli -- list todo 1
```

Mark a task as done:

```cmd
npm run cli -- done TASK_ID
```

Delete a task:

```cmd
npm run cli -- delete TASK_ID
```

### Error handling examples

```cmd
npm run cli -- add ""
npm run cli -- done invalid-id
npm run cli -- delete invalid-id
```

Invalid input produces a readable error message and a non-zero exit code.

### Storage and asynchronous file operations

Tasks are stored locally in `data/tasks.json`. The CLI uses Node.js `fs/promises` to read and write the file asynchronously.

When saving tasks, the application first writes to a temporary file and then renames it to the destination. This reduces the risk of leaving incomplete JSON data in the main storage file.

A missing task file is initialized as an empty array. Generated task data is excluded from Git through `.gitignore`.

### Reusable task helpers

The `src/utils/taskHelpers.js` module provides pure functions for filtering tasks by status, sorting by creation date, counting tasks by status, and pagination.

The CLI remains separate from the Week 01 HTTP server. No CLI commands are exposed as HTTP endpoints.