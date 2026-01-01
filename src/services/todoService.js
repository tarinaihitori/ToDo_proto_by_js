import { todos } from "../models/todoModel.js";

export function addTodo(text) {
  todos.push({
    //今回は学習用だと思うので、idが日付にして一意性を担保していると思いますが、UUIDv4, UUIDv7, CUID, nanoID, AutoIncerementなどいろいろあります。
    id: Date.now(),
    text: text,
    completed: false,
  });
}

export function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index !== -1) {
    //ここはspliceではなく、sliceして新しい配列を返したいですね。
    // 基本的にイミュータブルで設計したい。
    // spliceとsliceの違いはドキュメントを見てください。
    todos.splice(index, 1);
  }
}

//このあたりも配列をコピーして、元の配列を壊さない形で書きたいです。
//map 関数を調べてみてほしいです。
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
