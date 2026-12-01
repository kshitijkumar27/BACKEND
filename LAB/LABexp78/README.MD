# Experiment 07 & 08: ES6, DOM Manipulation, and Event Handling

## Objective

To understand and apply **ES6 (ECMAScript 2015)** features in JavaScript, learn **DOM (Document Object Model) manipulation**, and implement **event handling** to build interactive web pages.

By completing this experiment, we learn how to:

- Write modern JavaScript using ES6 features
- Dynamically modify HTML elements using the DOM
- Handle user interactions using event listeners
- Create and manage JavaScript objects
- Add and delete elements dynamically
- Update application state
- Implement event delegation

---

## Application

A simple interactive **To-Do List application** is created.

The application allows the user to:

- Add a new task
- Add a task by pressing the **Enter** key
- Display tasks dynamically
- Mark a task as completed
- Delete a task
- Update the task list without reloading the page

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- ES6
- DOM API

---

# ES6 Features Used

## 1. `let` and `const`

Modern ES6 variable declarations are used throughout the application.

```javascript id="jap2ay"
let tasks = [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
```

`let` is used for the task array because its value changes, while `const` is used for DOM element references.

---

## 2. ES6 Classes

A `Task` class is used to create task objects.

```javascript id="xfnw5j"
class Task {
    constructor(title) {
        this.id = Date.now();
        this.title = title;
        this.completed = false;
    }
}
```

Each task contains:

- `id`
- `title`
- `completed`

`Date.now()` is used to generate an ID for each task.

---

## 3. Arrow Functions

Arrow functions are used throughout the application.

```javascript id="0smnl7"
const addTask = () => {
    // Add task
};
```

They provide a shorter syntax for defining JavaScript functions.

---

## 4. Spread Operator

The spread operator is used when adding a new task.

```javascript id="xjlh2a"
tasks = [...tasks, new Task(title)];
```

It creates a new array containing the existing tasks and the newly created task.

The spread operator is also used while updating a task:

```javascript id="wx5q9q"
{ ...t, completed: !t.completed }
```

---

## 5. Destructuring

Object destructuring is used while processing tasks.

```javascript id="64v8va"
tasks.forEach(({ id, title, completed }) => {
```

Instead of accessing every property separately, `id`, `title`, and `completed` are extracted directly from each task.

---

# DOM Manipulation

The application uses JavaScript to dynamically modify the webpage.

## Selecting Elements

```javascript id="q7f0bf"
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
```

These statements select existing HTML elements from the DOM.

---

## Creating Elements

New list items are dynamically created using:

```javascript id="w8n5y1"
const li = document.createElement("li");
const span = document.createElement("span");
const delBtn = document.createElement("button");
```

The elements are then added to the page using:

```javascript id="8j5l17"
li.append(span, delBtn);
list.appendChild(li);
```

---

## Modifying Content

The task title is displayed using:

```javascript id="azc28n"
span.textContent = title;
```

Completed tasks receive the `done` CSS class:

```javascript id="b1ey47"
if (completed) span.classList.add("done");
```

This displays completed tasks with a line through their text.

---

# Event Handling

## Add Button Event

```javascript id="yp3ic7"
addBtn.addEventListener("click", addTask);
```

When the **Add** button is clicked, the `addTask()` function executes.

---

## Keyboard Event

```javascript id="t8bb8f"
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});
```

This allows users to add a task by pressing the **Enter** key.

---

# Event Delegation

Instead of attaching separate event listeners to every task, one listener is attached to the task list.

```javascript id="2cln84"
list.addEventListener("click", (event) => {
```

The clicked list item is identified using:

```javascript id="kj7og7"
const li = event.target.closest("li");
```

Its task ID is obtained using:

```javascript id="wj21f3"
const id = Number(li.dataset.id);
```

This technique is known as **event delegation**.

---

# Deleting a Task

If the Delete button is clicked:

```javascript id="5og3vn"
tasks = tasks.filter(t => t.id !== id);
renderTasks();
```

`filter()` creates a new array excluding the selected task.

---

# Marking Tasks as Complete

When a task is clicked, its completion status is changed:

```javascript id="n6yfb9"
tasks = tasks.map(t =>
    t.id === id
        ? { ...t, completed: !t.completed }
        : t
);
```

The `map()` method creates an updated task array.

The CSS class:

```css id="ylh9yk"
.done {
    text-decoration: line-through;
    color: gray;
}
```

visually identifies completed tasks.

---

## Rendering Tasks

The `renderTasks()` function updates the displayed task list.

```javascript id="og1y7g"
const renderTasks = () => {
    list.innerHTML = "";

    tasks.forEach(({ id, title, completed }) => {
        // Create and display task
    });
};
```

Whenever a task is added, deleted, or updated, `renderTasks()` is called again.

---

## Project Structure

```text id="5r4rsy"
LABexp78/
│
├── index.html
├── app.js
└── README.md
```

---

## How to Run

1. Open the `LABexp78` folder in Visual Studio Code.
2. Open `index.html`.
3. Run it using **Live Server** or open it directly in a web browser.
4. Enter a task in the input field.
5. Click **Add** or press **Enter**.
6. Click a task to mark it as completed.
7. Click **Delete** to remove a task.

---

## Concepts Demonstrated

- ES6 / ECMAScript 2015
- `let` and `const`
- ES6 Classes
- Arrow Functions
- Spread Operator
- Object Destructuring
- Array `forEach()`
- Array `filter()`
- Array `map()`
- DOM Selection
- DOM Manipulation
- Dynamic Element Creation
- `classList`
- `dataset`
- Event Listeners
- Keyboard Events
- Click Events
- Event Delegation
- Application State Management

---

## Result

Successfully developed an interactive **To-Do List application** using ES6 JavaScript, DOM manipulation, and event handling.

The application dynamically creates and updates HTML elements and allows users to **add, complete, and delete tasks** without reloading the webpage.

---

**Kshitij Kumar**  
**SAP ID: 590011593**