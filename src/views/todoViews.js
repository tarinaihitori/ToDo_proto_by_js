import { todos } from "../models/todoModel.js";
import { currentFilter } from "../controllers/todoController.js";

const FILTER = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

function getVisibleTodos(todos, filter) {
  if (filter === FILTER.ACTIVE) {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === FILTER.COMPLETED) {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

export function renderTodos(onDelete, onToggle) {
  const ul = document.querySelector("#todo-list");
  ul.innerHTML = "";
  const visibleTodos = getVisibleTodos(todos, currentFilter);

  visibleTodos.forEach((todo) => {
    const li = document.createElement("li");

    if (todo.completed) {
      li.classList.add("completed");
    }

    const span = document.createElement("span");
    span.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", () => {
      onDelete(todo.id);
    });

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
      onToggle(todo.id);
    });

    li.appendChild(span);
    li.appendChild(deleteButton);
    li.appendChild(checkbox);
    ul.appendChild(li);
  });
}
