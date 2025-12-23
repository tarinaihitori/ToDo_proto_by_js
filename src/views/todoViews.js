import { todos } from "../models/todoModel.js";

export function renderTodos() {
  const ul = document.querySelector("#todo-list");
  ul.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.textContent = todo.text;
    ul.appendChild(li);
  });
}
