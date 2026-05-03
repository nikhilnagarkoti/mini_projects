let addTaskBtn = document.getElementById("addTaskBtn");
let input = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let clearAllBtn = document.getElementById("clearAllBtn");

document.addEventListener("DOMContentLoaded", loadTasks);

function createTask(taskText, isCompleted = false) {
  let listItem = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = taskText;

  if (isCompleted) span.classList.add("completed");

  let btnContainer = document.createElement("div");
  btnContainer.classList.add("task-buttons");

  let editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.classList.add("edit-btn");

  let deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("delete-btn");

  btnContainer.appendChild(editButton);
  btnContainer.appendChild(deleteButton);

  listItem.appendChild(span);
  listItem.appendChild(btnContainer);

  taskList.appendChild(listItem);
}

function addTask() {
  let task = input.value.trim();
  if (task === "") return;
  createTask(task);
  saveTasks();
  input.value = "";
}

addTaskBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

clearAllBtn.addEventListener("click", function () {
  taskList.innerHTML = "";
  saveTasks();
});

taskList.addEventListener("click", function (event) {
  let listItem = event.target.closest("li");

  if (event.target.classList.contains("delete-btn")) {
    listItem.remove();
    saveTasks();
  }

  if (event.target.classList.contains("edit-btn")) {
    let span = listItem.querySelector("span");

    let inputField = document.createElement("input");
    inputField.type = "text";
    inputField.value = span.textContent;

    listItem.replaceChild(inputField, span);
    inputField.focus();

    inputField.addEventListener("keypress", function (e) {
      if (e.key === "Enter") saveEdit(inputField, listItem);
    });

    inputField.addEventListener("blur", function () {
      saveEdit(inputField, listItem);
    });
  }

  if (event.target.tagName === "SPAN") {
    event.target.classList.toggle("completed");
    saveTasks();
  }
});

function saveEdit(inputField, listItem) {
  let newText = inputField.value.trim();

  let span = document.createElement("span");
  span.textContent = newText === "" ? "Untitled Task" : newText;

  listItem.replaceChild(span, inputField);
  saveTasks();
}

function saveTasks() {
  let tasks = [];

  document.querySelectorAll("#taskList li").forEach((li) => {
    let span = li.querySelector("span");
    tasks.push({
      text: span.textContent,
      completed: span.classList.contains("completed"),
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => {
    createTask(task.text, task.completed);
  });
}

let themeToggle = document.getElementById("themeToggle");


document.addEventListener("DOMContentLoaded", () => {
  let savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☀️";
  }
});


themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});