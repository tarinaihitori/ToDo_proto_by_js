import { addTodo } from "../services/todoService.js";
import { renderTodos } from "../views/todoViews.js";

export function initTodoController() {
  const input = document.querySelector("#todo-input");
  const addButton = document.querySelector("#add-btn");

  addButton.addEventListener("click", () => {
    const text = input.value;
    if (!text) return;

    addTodo(text);
    renderTodos();

    input.value = "";
  });
}
