import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Store = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (text: string) => Promise<void>;
  toggleTodo: (id: number) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
};

export const useTodoStore = create<Store>()(
  devtools((set, get) => ({
    todos: [],
    loading: false,
    error: null,

    fetchTodos: async () => {
      set({ loading: true });
      const res = await fetch("/api/todos");
      const data = await res.json();
      set({ todos: data, loading: false });
    },

    addTodo: async (text) => {
      const optimistic = {
        id: Date.now(),
        text,
        completed: false,
      };

      set({ todos: [...get().todos, optimistic] });

      const res = await fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify({ text }),
      });

      const saved = await res.json();

      set({
        todos: get().todos.map((t) =>
          t.id === optimistic.id ? saved : t
        ),
      });
    },

    toggleTodo: async (id) => {
      set({
        todos: get().todos.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      });

      const todo = get().todos.find((t) => t.id === id);

      await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !todo?.completed }),
      });
    },

    deleteTodo: async (id) => {
      set({ todos: get().todos.filter((t) => t.id !== id) });
      await fetch(`/api/todos/${id}`, { method: "DELETE" });
    },
  }))
);
