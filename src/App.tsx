import { useState } from 'react';
import type { Task } from './types/task';
import TaskForm from './components/taskform/TaskForm';
import TaskList from './components/tasklist/TaskList';
import TaskCounter from './components/taskcounter/TaskCounter';
import '../src/App.css'

function App() {
  // TODO: Create state for tasks array
  // const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    // TODO: Create task with unique id (hint: use Date.now())
    // TODO: Add to tasks array (hint: setTasks([...tasks, task]))
  };

  const handleToggle = (id: number) => {
    // TODO: Find task by id and flip its completed value
    // Hint: setTasks(tasks.map(task => 
    //   task.id === id ? { ...task, completed: !task.completed } : task
    // ))
  };

  const handleDelete = (id: number) => {
    // TODO: Remove task with matching id
    // Hint: setTasks(tasks.filter(task => task.id !== id))
  };

  return (
    <div className='container'>
      <h1>📝 Task Manager</h1>
      
      <TaskCounter />
      <TaskForm />
      <TaskList />
      {/* TODO: Add TaskList */}
    </div>
  );
}

export default App;