import { todos } from "../models/todoModel.js";
import { currentFilter } from "../controllers/todoController.js";

const FILTER = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

//ここは現在、完了という条件しかないので、これでいいんですが、例えばcompeletedが今後、todoやdoing的なstatusとして扱いたいとなったときに
//completedをstatusにしてenum的に入れれるようになったときのことは考えておきたいです。
function getVisibleTodos(todos, filter) {
  if (filter === FILTER.ACTIVE) {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === FILTER.COMPLETED) {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

export function renderTodos(onDelete, onToggle, onUpdate) {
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

    span.addEventListener("dblclick", () => {
      const input = document.createElement("input");
      input.type = "text";
      input.value = todo.text;

      li.replaceChild(input, span);
      input.focus();

      function finishEdit() {
        const newText = input.value.trim();
        if (newText) {
          onUpdate(todo.id, newText);
        } else {
          onUpdate(todo.id, newText);
        }
      }

      input.addEventListener("blur", finishEdit);

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          finishEdit();
        }
      });
    });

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

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    ul.appendChild(li);
  });
}
