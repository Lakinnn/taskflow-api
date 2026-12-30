import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

import { readJson, writeJson } from '../src/utils/jsonUtils.js';

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const DATA_FILE = path.join(currentDirectory, '..', 'data', 'tasks.json');

const VALID_PRIORITIES = ['low', 'medium', 'high'];

const VALID_STATUSES = ['todo', 'in-progress', 'done'];

// Get all tasks
export async function getTasks() {
    const tasks = await readJson(DATA_FILE, []);

    if (!Array.isArray(tasks)) {
        throw new Error('Task storage is invalid. Expected a JSON array.');
    }

    return tasks;
}

// Add a new task
export async function addTask(title, priority = 'medium') {
    if (!title || !title.trim()) {
        throw new Error('Task title cannot be empty.');
    }

    if (!VALID_PRIORITIES.includes(priority)) {
        throw new Error('Priority must be low, medium or high.');
    }

    const tasks = await getTasks();

    const newTask = {
        id: randomUUID(),
        title: title.trim(),
        status: 'todo',
        priority,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    await writeJson(DATA_FILE, tasks);

    return newTask;
}

// Mark a task as done
export async function completeTask(id) {
    const tasks = await getTasks();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    task.status = 'done';

    await writeJson(DATA_FILE, tasks);

    return task;
}

// Delete a task
export async function deleteTask(id) {
    const tasks = await getTasks();

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    await writeJson(DATA_FILE, tasks);

    return deletedTask;
}