/**
 * Actividad 2.1 — To Do List
 *
 * Lista de tareas interactiva con manipulación del DOM.
 * Permite agregar, marcar como completada y eliminar tareas.
 */

const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

function updateEmptyState() {
  const hasTasks = taskList.children.length > 0;
  emptyMessage.classList.toggle("app__empty--hidden", hasTasks);
}

function createTaskItem(text) {
  const listItem = document.createElement("li");
  listItem.classList.add("task-item");

  const taskText = document.createElement("span");
  taskText.classList.add("task-item__text");
  taskText.textContent = text;

  const completeBtn = document.createElement("button");
  completeBtn.classList.add("task-item__btn", "task-item__btn--complete");
  completeBtn.type = "button";
  completeBtn.textContent = "Completar";
  completeBtn.addEventListener("click", () => {
    listItem.classList.toggle("task-item--completed");
    const isCompleted = listItem.classList.contains("task-item--completed");
    completeBtn.textContent = isCompleted ? "Desmarcar" : "Completar";
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("task-item__btn", "task-item__btn--delete");
  deleteBtn.type = "button";
  deleteBtn.textContent = "Eliminar";
  deleteBtn.addEventListener("click", () => {
    listItem.remove();
    updateEmptyState();
  });

  listItem.append(taskText, completeBtn, deleteBtn);
  return listItem;
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    taskInput.focus();
    return;
  }

  const taskItem = createTaskItem(text);
  taskList.appendChild(taskItem);

  taskInput.value = "";
  taskInput.focus();
  updateEmptyState();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

updateEmptyState();
