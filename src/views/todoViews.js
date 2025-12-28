import { todos } from "../models/todoModel.js";

export function renderTodos(onDelete, onToggle) {
  const ul = document.querySelector("#todo-list");
  ul.innerHTML = "";

  todos.forEach((todo) => {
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
