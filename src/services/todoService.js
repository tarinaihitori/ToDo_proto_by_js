import { todos } from "../models/todoModel.js";

export function addTodo(text) {
  todos.push({
    id: Date.now(),
    text: text,
    completed: false,
  });
}

export function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
  }
}

export function toggleTodo(id) {
  const todo = todos.find((todo) => todo.id === id);
  if (!todo) return;

  todo.completed = !todo.completed;
}

export function updateTodo(id, newText) {
  const todo = todos.find((todo) => todo.id === id);
  if (!todo) return;

  todo.text = newText;
}
