import {
    addTask,
    getTasks,
    completeTask,
    deleteTask
} from './taskStore.js';

import {
    filterByStatus,
    sortByDate,
    countByStatus,
    paginate
} from '../src/utils/taskHelpers.js';

const args = process.argv.slice(2);

const command = args[0];

async function runCLI() {
    switch (command) {

        case 'add': {
            const title = args[1];
            const priority = args[2] || 'medium';

            const task = await addTask(title, priority);

            console.log('\nTask created successfully!');
            console.log(`ID: ${task.id}`);
            console.log(`Title: ${task.title}`);
            console.log(`Priority: ${task.priority}`);
            console.log(`Status: ${task.status}`);

            break;
        }

               case 'list': {
            const tasks = await getTasks();

            const status = args[1];
            const page = Number(args[2]) || 1;
            const limit = 5;

            let displayedTasks = tasks;

            if (status) {
                const validStatuses = ['todo', 'in-progress', 'done'];

                if (!validStatuses.includes(status)) {
                    throw new Error('Status must be todo, in-progress or done.');
                }

                displayedTasks = filterByStatus(displayedTasks, status);
            }

            displayedTasks = sortByDate(displayedTasks, 'newest');

            if (displayedTasks.length === 0) {
                console.log('No matching tasks found.');
                break;
            }

            const pageCount = Math.ceil(displayedTasks.length / limit);

            if (page < 1 || page > pageCount) {
                throw new Error(`Page must be between 1 and ${pageCount}.`);
            }

            displayedTasks = paginate(displayedTasks, page, limit);

            console.log(`\nYOUR TASKS — Page ${page}/${pageCount}\n`);

            displayedTasks.forEach((task, index) => {
                console.log(`${(page - 1) * limit + index + 1}. ${task.title}`);
                console.log(`   ID: ${task.id}`);
                console.log(`   Status: ${task.status}`);
                console.log(`   Priority: ${task.priority}`);
                console.log(`   Created: ${task.createdAt}`);
                console.log('');
            });

            const counts = countByStatus(tasks);

            console.log('TASK SUMMARY');
            console.log(`Todo: ${counts.todo}`);
            console.log(`In progress: ${counts['in-progress']}`);
            console.log(`Done: ${counts.done}`);

            break;
        }
        case 'done': {
            const id = args[1];

            if (!id) {
                throw new Error('Please provide a task ID. Example: npm run cli -- done <id>');
            }

            const task = await completeTask(id);

            console.log(`Task "${task.title}" marked as done.`);

            break;
        }

        case 'delete': {
            const id = args[1];

            if (!id) {
                throw new Error('Please provide a task ID. Example: npm run cli -- delete <id>');
            }

            const task = await deleteTask(id);

            console.log(`Task "${task.title}" deleted successfully.`);

            break;
        }

        default:
            throw new Error(
                'Unknown command. Use: add, list, done or delete.'
            );
    }
}

runCLI().catch(error => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
});