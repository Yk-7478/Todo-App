"use client";

import { useEffect, useState } from "react";
import { useTodoStore, type Todo } from "@/stores/useTodoStores";

export default function Page() {
  const { todos, fetchTodos, addTodo, toggleTodo, deleteTodo } =
    useTodoStore();

  const [text, setText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Todo App</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodo(text);
          setText("");
        }}
        className="flex gap-2 mb-4"
      >
        <input
          className="border p-2 flex-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="border px-4">Add</button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo: Todo) => (
          <li
            key={todo.id}
            className="flex justify-between border p-2"
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              className={todo.completed ? "line-through" : ""}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
