import type { Task } from "../../types/task";
import style from "./taskItem.module.css";

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  // TODO: Display task title, priority, completion status
  // TODO: Call onToggle(task.id) when clicked
  // TODO: Call onDelete(task.id) when delete button clicked
  // Hint: Use e.stopPropagation() on delete button to prevent triggering onToggle

  return (
    <div className={style["list-bar"]}>
      <div className={style["list-title"]}>
        <input type="checkbox" />
        <span>drink-water</span>
      </div>

      <div className={style["list-manage"]}>
        <span>🔴 High</span>
        <button>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
