import { loadTasks, saveTasks } from './modules/storage.js';
import { renderTaskList } from './modules/render.js';
import { validateTaskInput } from './modules/validation.js';

let tasks = loadTasks();

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Create Task
function createTask(text) {
    return {
        id: Date.now(),
        text: text.trim(),
        completed: false
    };
}

// Initial render
renderTaskList(taskList, tasks);

// Add Task
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateTaskInput(input.value)) {
        tasks.push(createTask(input.value));
        saveTasks(tasks);
        renderTaskList(taskList, tasks);
        input.value = '';
    }
});

// Handle Delete & Toggle
taskList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    const id = Number(li.dataset.id);
    const index = tasks.findIndex(t => t.id === id);

    // Delete
    if (e.target.classList.contains('delete-btn')) {
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTaskList(taskList, tasks);
    }

    // Toggle Complete
    if (e.target.type === 'checkbox') {
        tasks[index].completed = e.target.checked;
        saveTasks(tasks);
        li.classList.toggle('completed');
    }
});