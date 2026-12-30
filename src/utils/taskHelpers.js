// Filter tasks by status
export function filterByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}

// Sort tasks by creation date
export function sortByDate(tasks, order = 'newest') {
    const sortedTasks = [...tasks];

    sortedTasks.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);

        return order === 'oldest'
            ? dateA - dateB
            : dateB - dateA;
    });

    return sortedTasks;
}

// Count tasks by status
export function countByStatus(tasks) {
    return {
        todo: tasks.filter(task => task.status === 'todo').length,
        'in-progress': tasks.filter(task => task.status === 'in-progress').length,
        done: tasks.filter(task => task.status === 'done').length
    };
}

// Return one page of tasks
export function paginate(tasks, page = 1, limit = 5) {
    const start = (page - 1) * limit;

    return tasks.slice(start, start + limit);
}