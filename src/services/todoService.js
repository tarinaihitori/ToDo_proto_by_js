import { todos } from "../models/todoModel.js";

export function addTodo(text) {
  todos.push({
    id: Date.now(),
    text: text,
  });
}

export function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
  }
}
