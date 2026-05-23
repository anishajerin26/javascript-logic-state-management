let tasks = [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks =
  document.getElementById("totalTasks");

const completedTasks =
  document.getElementById("completedTasks");

const pendingTasks =
  document.getElementById("pendingTasks");

loadTasks();

document
  .getElementById("addBtn")
  .addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {

  if (e.key === "Enter") {

    addTask();
  }
});

searchInput.addEventListener("input", renderTasks);

document.querySelectorAll(".filters button")
.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    renderTasks();
  });

});

function addTask() {

  const text = taskInput.value.trim();

  if (text === "") return;

  const task = {

    id: Date.now(),

    text: text,

    completed: false,

    due: dueDate.value,

    priority: priority.value
  };

  tasks.push(task);

  saveTasks();

  renderTasks();

  taskInput.value = "";

  dueDate.value = "";
}

function renderTasks() {

  taskList.innerHTML = "";

  let filteredTasks = [...tasks];

  if (currentFilter === "active") {

    filteredTasks =
      filteredTasks.filter(task => !task.completed);
  }

  if (currentFilter === "completed") {

    filteredTasks =
      filteredTasks.filter(task => task.completed);
  }

  const searchText =
    searchInput.value.toLowerCase();

  filteredTasks =
    filteredTasks.filter(task =>
      task.text.toLowerCase().includes(searchText)
    );

  filteredTasks.forEach(task => {

    const li = document.createElement("li");

    li.classList.add(
      task.priority.toLowerCase()
    );

    li.innerHTML = `

      <div>

        <h3 class="${task.completed ? 'done' : ''}">
          ${task.text}
        </h3>

        <small>
          Due: ${task.due || "No Date"}
        </small>

        <br>

        <small>
          Priority: ${task.priority}
        </small>

      </div>

      <div>

        <button onclick="toggleTask(${task.id})">
          ✔
        </button>

        <button onclick="editTask(${task.id})">
          Edit
        </button>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>

      </div>
    `;

    taskList.appendChild(li);
  });

  updateCounter();
}

function toggleTask(id) {

  tasks = tasks.map(task => {

    if (task.id === id) {

      task.completed = !task.completed;
    }

    return task;
  });

  saveTasks();

  renderTasks();
}

function deleteTask(id) {

  tasks = tasks.filter(task => task.id !== id);

  saveTasks();

  renderTasks();
}

function editTask(id) {

  const newText = prompt("Edit Task");

  if (!newText) return;

  tasks = tasks.map(task => {

    if (task.id === id) {

      task.text = newText;
    }

    return task;
  });

  saveTasks();

  renderTasks();
}

function updateCounter() {

  totalTasks.textContent =
    tasks.length;

  completedTasks.textContent =
    tasks.filter(task => task.completed).length;

  pendingTasks.textContent =
    tasks.filter(task => !task.completed).length;
}

function saveTasks() {

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function loadTasks() {

  const saved =
    localStorage.getItem("tasks");

  if (saved) {

    tasks = JSON.parse(saved);
  }

  renderTasks();
}
const darkToggle =
  document.getElementById("darkToggle");

darkToggle.addEventListener("change", () => {

  document.body.classList.toggle("dark");
});