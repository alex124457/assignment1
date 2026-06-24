// ===========================================================
// Task Manager — Application Logic
// Handles: adding, completing, and deleting tasks,
// plus updating the empty-state message and progress bar.
// ===========================================================

// --- Grab references to the DOM elements we need ---
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');

// Each task is stored as { id, name, completed }
let tasks = [];
let nextId = 1;

// --- Event listeners ---

// Add a task when the button is clicked
addTaskBtn.addEventListener('click', addTask);

// Add a task when Enter is pressed inside the input field
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

// --- Core functions ---

function addTask() {
  const name = taskInput.value.trim();

  // Ignore empty input so users can't add blank tasks
  if (name === '') {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: nextId++,
    name: name,
    completed: false,
  });

  taskInput.value = '';
  taskInput.focus();
  render();
}

function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

// --- Rendering ---

// Rebuilds the <ul> from the current tasks array.
// Simple and predictable for a small list like this.
function render() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    // Complete toggle button (circle with checkmark)
    const checkBtn = document.createElement('button');
    checkBtn.className = 'task-item__check';
    checkBtn.type = 'button';
    checkBtn.setAttribute(
      'aria-label',
      task.completed ? 'Mark as not completed' : 'Mark as completed'
    );
    checkBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    checkBtn.addEventListener('click', () => toggleComplete(task.id));

    // Task name
    const nameSpan = document.createElement('span');
    nameSpan.className = 'task-item__name';
    nameSpan.textContent = task.name;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'task-item__delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', `Delete "${task.name}"`);
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkBtn);
    li.appendChild(nameSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateEmptyState();
  updateProgress();
}

function updateEmptyState() {
  emptyState.style.display = tasks.length === 0 ? 'block' : 'none';
}

function updateProgress() {
  if (tasks.length === 0) {
    progressSection.hidden = true;
    return;
  }

  progressSection.hidden = false;
  const completedCount = tasks.filter((t) => t.completed).length;
  const percent = Math.round((completedCount / tasks.length) * 100);

  progressFill.style.width = percent + '%';
  progressLabel.textContent = `${completedCount} of ${tasks.length} done`;
}

// Initial render (shows the empty state on first load)
render();
