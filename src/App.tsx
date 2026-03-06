import { useState, useEffect } from "react";
import type { Task } from "./types/task";
import TaskForm from "./components/taskform/TaskForm";
import TaskList from "./components/tasklist/TaskList";
import TaskCounter from "./components/taskcounter/TaskCounter";
import "../src/App.css";

function App() {
  // : Create state for tasks array
  const [tasks, setTasks] = useState<Task[]>(()=> {
    const stored = localStorage.getItem("tasks")
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(()=> {
    localStorage.setItem("tasks",JSON.stringify(tasks))
  },[tasks])


  const handleAddTask = (newTask: Omit<Task, "id">) => {
    const task = { ...newTask, id: Date.now() };
    setTasks([...tasks, task]);
  };

  const handleToggle = (id: number) => {
    // : Find task by id and flip its completed value
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const handleDelete = (id: number) => {
    // : Remove task with matching id
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <h1>📝 Task Manager</h1>

      <TaskCounter
        total={tasks.length}
        remaining={tasks.filter((task) => !task.completed).length}
      />
      <TaskForm onAdd={handleAddTask} />
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
      {/* TODO: Add TaskList */}
    </div>
  );
}

export default App;
