import {
  addTodo,
  deleteTodo,
  toggleTodo,
  updateTodo,
} from "../services/todoService.js";
import { renderTodos } from "../views/todoViews.js";

export let currentFilter = "all";

export function initTodoController() {
  const input = document.querySelector("#todo-input");
  const addButton = document.querySelector("#add-btn");
  const filterButtons = document.querySelectorAll("#filters button");

  function handleRender() {
    renderTodos(handleDelete, handleToggle, handleUpdate);
  }

  function handleDelete(id) {
    deleteTodo(id);
    handleRender();
  }

  function handleToggle(id) {
    toggleTodo(id);
    handleRender();
  }

  function handleFilterChange(filter) {
    currentFilter = filter;

    document.querySelectorAll("#filters button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });

    handleRender();
  }

  function handleUpdate(id, newText) {
    updateTodo(id, newText);
    handleRender();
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
    //ここでnull, 空文字チェックしているのはいいですね。
    // コントローラーでやるか、それともサービスでももう一回バリデーションをするかなどは意外と論争があります。
    // Design by Contract、防御的プログラミングあたりのワードで検索してみてください。
    //最近はDesign by Contractが主流な気がします。
    if (!text) return;

    addTodo(text);
    handleRender();

    input.value = "";
  });

  handleRender();
}
