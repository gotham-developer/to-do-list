import { useEffect, useState } from 'react';
import { storage } from '../utils/storage.js';

const STORAGE_KEY = 'todo-app:v3';

const createTodo = (text, { priority, dueDate }) => ({
  id: crypto.randomUUID(),
  text,
  completed: false,
  priority,
  dueDate: dueDate || null,
  createdAt: Date.now(),
});

export function useTodos() {
  const [todos, setTodos] = useState(() => storage.get(STORAGE_KEY, []));

  useEffect(() => {
    storage.set(STORAGE_KEY, todos);
  }, [todos]);

  const addTodo = (text, options) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [createTodo(trimmed, options), ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTodo = (id, updates) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
  };
}
