import { todos } from "../models/todoModel.js";

export function addTodo(text) {
  todos.push({
    id: Date.now(),
    text: text,
  });
}
