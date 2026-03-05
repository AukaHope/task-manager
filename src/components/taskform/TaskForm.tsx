import { useState } from 'react';
import type { Priority, Task } from '../../types/task';
import style from './taskForm.module.css'

type TaskFormProps = {
  onAdd: (task: Omit<Task, 'id'>) => void;
};

function TaskForm({ onAdd }: TaskFormProps) {
  // : Create state for title (string)
  // const [title, setTitle] = useState('');
  const [title, setTitle] = useState();
  
  // : Create state for priority (Priority type, default 'medium')
  // const [priority, setPriority] = useState<Priority>('medium');
  const [priority, setPriority] = useState<Priority>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: Validate title is not empty
    // TODO: Call onAdd with { title, priority, completed: false }
    // TODO: Reset form fields
  };

  return (

    <div className={style["container"]}>
      <h1 className={style["title"]}>Add New Task</h1>
      <form onSubmit={handleSubmit} className={style["form"]}>
        {/* : Add text input for title */}
        <input type='text' value={title} className={style["input-field"]} placeholder='Task title...'/>
        {/* : Add select dropdown for priority (high, medium, low) */}
        <select value={priority} className={style["select-field"]}>
          <option value='high'>High</option>
          <option value='Medium'>Medium</option>
          <option value='low'>Low</option>
        </select>
        {/* : Add submit button */}
        <button type='submit' className={style["submit"]}>Add</button>
      </form>
    </div>
    
  );
}

export default TaskForm;