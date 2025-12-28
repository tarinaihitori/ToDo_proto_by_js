import { addTodo, deleteTodo, toggleTodo } from "../services/todoService.js";
import { renderTodos } from "../views/todoViews.js";

export function initTodoController() {
  const input = document.querySelector("#todo-input");
  const addButton = document.querySelector("#add-btn");

  function handleDelete(id) {
    deleteTodo(id);
    renderTodos(handleDelete, handleToggle);
  }

  function handleToggle(id) {
    toggleTodo(id);
    renderTodos(handleDelete, handleToggle);
  }

  addButton.addEventListener("click", () => {
    const text = input.value;
    if (!text) return;

    addTodo(text);
    renderTodos(handleDelete, handleToggle);

    input.value = "";
  });

  renderTodos(handleDelete);
}
