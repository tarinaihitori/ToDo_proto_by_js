import { addTodo, deleteTodo, toggleTodo } from "../services/todoService.js";
import { renderTodos } from "../views/todoViews.js";

export let currentFilter = "all";

export function initTodoController() {
  const input = document.querySelector("#todo-input");
  const addButton = document.querySelector("#add-btn");
  const filterButtons = document.querySelectorAll("#filters button");

  function handleDelete(id) {
    deleteTodo(id);
    renderTodos(handleDelete, handleToggle);
  }

  function handleToggle(id) {
    toggleTodo(id);
    renderTodos(handleDelete, handleToggle);
  }

  function handleFilterChange(filter) {
    currentFilter = filter;

    document.querySelectorAll("#filters button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });

    renderTodos(handleDelete, handleToggle);
  }

  function setupFilterEvents(buttons) {
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        handleFilterChange(button.dataset.filter);
      });
    });
  }

  setupFilterEvents(filterButtons);

  addButton.addEventListener("click", () => {
    const text = input.value;
    if (!text) return;

    addTodo(text);
    renderTodos(handleDelete, handleToggle);

    input.value = "";
  });

  renderTodos(handleDelete, handleToggle);
}
