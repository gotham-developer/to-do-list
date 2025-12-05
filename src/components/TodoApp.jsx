import { useState, useMemo } from 'react';
import { useTodos } from '../hooks/useTodos.js';
import TodoInput from './TodoInput.jsx';
import TodoToolbar from './TodoToolbar.jsx';
import TodoList from './TodoList.jsx';

const FILTERS = {
  all: 'ALL',
  active: 'ACTIVE',
  completed: 'COMPLETED',
};

const SORT_ORDERS = {
  newest: 'NEWEST',
  oldest: 'OLDEST',
};

export default function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } =
    useTodos();

  const [filter, setFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const remainingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - remainingCount;

  const visibleTodos = useMemo(() => {
    let list = [...todos];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter((t) => t.text.toLowerCase().includes(q));
    }

    if (filter === FILTERS.active) {
      list = list.filter((t) => !t.completed);
    } else if (filter === FILTERS.completed) {
      list = list.filter((t) => t.completed);
    }

    list.sort((a, b) =>
      sortOrder === SORT_ORDERS.newest
        ? b.createdAt - a.createdAt
        : a.createdAt - b.createdAt
    );

    return list;
  }, [todos, filter, sortOrder, searchTerm]);

  return (
    <div className='d-flex flex-column h-100'>
      {/* Top App Bar */}
      <header className='mb-4'>
        <div className='d-flex justify-content-between align-items-center'>
          <div>
            <h2 className='mb-0 text-primary fw-bold'>To-Do List</h2>
            <div className='text-muted small'>Stay on top of your tasks</div>
          </div>
          <div className='badge rounded-pill bg-primary-subtle text-primary-emphasis'>
            {remainingCount} left
          </div>
        </div>
      </header>

      <TodoInput onAdd={addTodo} />

      <TodoToolbar
        filter={filter}
        onFilterChange={setFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
        todos={visibleTodos}
        onToggle={toggleTodo}
      />

      <div className='small text-muted mb-2'>
        {todos.length === 0
          ? 'No tasks yet. Add your first one.'
          : `${remainingCount} task${
              remainingCount !== 1 ? 's' : ''
            } remaining (${completedCount} completed)`}
      </div>

      <div className='flex-grow-1 overflow-auto px-1 px-sm-2'>
        <TodoList
          todos={visibleTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </div>
    </div>
  );
}
