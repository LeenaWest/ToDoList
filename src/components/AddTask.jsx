import React, { useState } from 'react';

function AddTask({ onAdd }) {
  const [task, setTask] = useState('');

  const handleAdd = () => {
    if (task.trim() !== '') {
      onAdd(task);
      setTask('');
    }
  };

  return (
    <div style={{ marginBottom: '10px' }}>
      <input
        type="text"
        placeholder="Add new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;