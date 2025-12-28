import { todos } from "../models/todoModel.js";

export function renderTodos(onDelete) {
  const ul = document.querySelector("#todo-list");
  ul.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", () => {
      onDelete(todo.id);
    });

    li.appendChild(span);
    li.appendChild(deleteButton);
    ul.appendChild(li);
  });
}
