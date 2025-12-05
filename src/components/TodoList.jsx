import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onDelete, onUpdate }) {
  if (todos.length === 0) {
    return (
      <div className='text-muted fst-italic mt-3'>
        No tasks match the current filters.
      </div>
    );
  }

  return (
    <div className='mt-2 pb-2'>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
