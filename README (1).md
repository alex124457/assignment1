# Simple Task Manager

A lightweight web app for managing daily tasks — add, complete, and delete — built with plain HTML, CSS, and JavaScript (no frameworks, no build step).

## Features

- **Add a task** by typing into the input field and clicking **Add**, or pressing **Enter**
- **View tasks** in a clean list
- **Complete a task** by clicking the circular checkmark — completed tasks get a strikethrough
- **Delete a task** at any time with the Delete button
- A small progress bar shows how many tasks are done out of the total

## Project Structure

```
task-manager/
├── index.html      # Page structure (input, button, task list)
├── style.css        # Layout, spacing, button styling, strikethrough effect
├── script.js         # DOM manipulation and event handling logic
└── README.md
```

## How It Works

- Tasks are kept in a JavaScript array (`tasks`), where each task is an object: `{ id, name, completed }`.
- `addTask()` reads the input value, pushes a new task object onto the array, and re-renders the list.
- `toggleComplete(id)` flips the `completed` flag for a task, which adds/removes the `.completed` CSS class (this is what triggers the strikethrough).
- `deleteTask(id)` filters the task out of the array.
- `render()` rebuilds the `<ul>` from the current array on every change, keeping the UI and data in sync.

## Running Locally

No installation needed — it's a static site.

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd task-manager
   ```
2. Open `index.html` directly in your browser (double-click it, or right-click → Open With → your browser).

That's it — no servers, dependencies, or build tools required.

## Tech Stack

- **HTML5** — semantic structure (`input`, `button`, `ul`, `li`)
- **CSS3** — flexbox layout, transitions, custom checkbox styling
- **Vanilla JavaScript (ES6)** — DOM manipulation and event handling, no external libraries

## Possible Future Improvements

- Persist tasks with `localStorage` so they survive a page reload
- Edit an existing task's name
- Filter/sort by completed vs. pending
- Drag-and-drop reordering

## Author

Created as part of a training assignment (Assignment 1: Simple Task Manager).
