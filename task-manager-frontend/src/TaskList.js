import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TaskList.css'

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const response = await axios.get(`${API_BASE}/api/tasks/`);
    setTasks(response.data);
  };

  const addTask = async () => {
    if (!newTask.trim()) {
      setShowPopup(true);
      return;
    }
    await axios.post(`${API_BASE}/api/tasks/`, { title: newTask });
    setNewTask('');
    fetchTasks();
  };

  const deleteTask = async (taskId) => {
    await axios.delete(`${API_BASE}/api/tasks/${taskId}/`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.patch(`${API_BASE}/api/tasks/${task.id}/`, { completed: !task.completed });
    fetchTasks();
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className='task-list-container'>
      <header>Task Manager</header>
      <input 
        type="text" 
        value={newTask} 
        onChange={(e) => setNewTask(e.target.value)} 
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task)}
              aria-label={`Mark ${task.title} as ${task.completed ? 'not completed' : 'completed'}`}
            />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {showPopup && (
        <div className='popup'>
          <p>Please enter a task!</p>
          <button onClick={closePopup}>OK</button>
        </div>
      )}
    </div>
  );
}

export default TaskList;
