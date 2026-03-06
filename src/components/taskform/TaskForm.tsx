import { useState } from "react";
import type { Priority, Task } from "../../types/task";
import style from "./taskForm.module.css";

type TaskFormProps = {
  onAdd: (task: Omit<Task, "id">) => void;
};

function TaskForm({ onAdd }: TaskFormProps) {
  // : Create state for title (string)
  const [title, setTitle] = useState("");

  // : Create state for priority (Priority type, default 'medium')
  const [priority, setPriority] = useState<Priority>("high");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // : Validate title is not empty
    if (!title.trim()) {
      alert("Title cannot be empty");
      return;
    }
    // : Call onAdd with { title, priority, completed: false }
    onAdd({ title, priority, completed: false });

    // : Reset form fields
    setTitle("");
    setPriority("high");
  };

  return (
    <div className={style["container"]}>
      <h1 className={style["title"]}>Add New Task</h1>
      <form onSubmit={handleSubmit} className={style["form"]}>
        {/* : Add text input for title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={style["input-field"]}
          placeholder="Task title..."
        />
        {/* : Add select dropdown for priority (high, medium, low) */}
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className={style["select-field"]}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {/* : Add submit button */}
        <button type="submit" className={style["submit"]}>
          Add
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
