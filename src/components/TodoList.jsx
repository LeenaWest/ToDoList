import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ tasks, onRemove, onToggle }) {
  return (
    <div>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default TodoList;