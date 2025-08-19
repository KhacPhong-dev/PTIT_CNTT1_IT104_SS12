import React, { useState } from 'react';
function B9() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Cras justo odio', completed: true },
    { id: 2, text: 'Cras justo odio', completed: false },
  ]);
  const [newTask, setNewTask] = useState('');

  function handleAddTask() {
    if (newTask.trim() === '') return;
    const newItem = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };
    setTasks([...tasks, newItem]);
    setNewTask('');
  }

  function handleToggle(id: number) {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function handleDelete(id: number) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function handleEdit(id: number) {
    const newText = prompt('Sửa công việc:');
    if (newText !== null && newText.trim() !== '') {
      setTasks(tasks.map(task => task.id === id ? { ...task, text: newText } : task));
    }
  }

  const styles = {
    container: {
      width: '600px',
      margin: '40px auto',
      padding: '30px',
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif',
    },
    title: {
      textAlign: 'center' as const,
      fontSize: '22px',
      marginBottom: '20px',
    },
    inputRow: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px',
    },
    input: {
      flex: 1,
      padding: '10px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    addButton: {
      backgroundColor: '#17a2b8',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      padding: '10px 20px',
      cursor: 'pointer',
    },
    tab: {
      color: '#007bff',
      marginBottom: '10px',
      borderBottom: '2px solid #007bff',
      display: 'inline-block',
      paddingBottom: '4px',
    },
    taskRow: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#f8f9fa',
      padding: '10px',
      marginBottom: '8px',
      borderRadius: '4px',
    },
    checkbox: {
      marginRight: '10px',
    },
    taskText: (completed: boolean) => ({
      textDecoration: completed ? 'line-through' : 'none',
      flex: 1,
      color: completed ? '#6c757d' : '#000',
    }),
    iconButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      marginLeft: '10px',
      fontSize: '16px',
    },
    deleteBtn: {
      color: '#dc3545',
    },
    editBtn: {
      color: '#007bff',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>Quản lý công việc</div>
      <div style={styles.inputRow}>
        <input
          type="text"
          placeholder="Thêm công việc"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAddTask} style={styles.addButton}>THÊM</button>
      </div>
      <div style={styles.tab}>TẤT CẢ CÔNG VIỆC</div>
      {tasks.map(task => (
        <div key={task.id} style={styles.taskRow}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => handleToggle(task.id)}
            style={styles.checkbox}
          />
          <div style={styles.taskText(task.completed)}>{task.text}</div>
          <button onClick={() => handleEdit(task.id)} style={{ ...styles.iconButton, ...styles.editBtn }}>✎</button>
          <button onClick={() => handleDelete(task.id)} style={{ ...styles.iconButton, ...styles.deleteBtn }}>🗑️</button>
        </div>
      ))}
    </div>
  );
}

export default B9;