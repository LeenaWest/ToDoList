import React from 'react';
import styles from '../styles/TodoItem.module.css';

function TodoItem({ task, onRemove, onToggle }) {
  return (
    <div className={styles.task}>
      <span
        className={task.completed ? styles.completed : ''}
        onClick={() => onToggle(task.id)}
        style={{ cursor: 'pointer' }}
      >
        {task.text}
      </span>
      <button onClick={() => onRemove(task.id)}>Remove</button>
    </div>
  );
}

export default TodoItem;