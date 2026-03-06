import type { Task } from "../../types/task";
import style from "./taskItem.module.css";

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  // : Display task title, priority, completion status
  // : Call onToggle(task.id) when clicked
  // : Call onDelete(task.id) when delete button clicked
  // Hint: Use e.stopPropagation() on delete button to prevent triggering onToggle

  return (
    <div
      className={style["list-bar"]}
      onClick={() => onToggle(task.id)}
      style={{
        borderLeft: `6px solid ${
          task.priority === "high" ? "#E54F40" : 
          task.priority === "medium" ? "#FFCA35" :
          "green"
        }`,
        margin: "0 0 10px 0"
      }}
    >
      <div className={style["list-title"]}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span
        style={{
          textDecoration: `${task.completed ? "line-through" : "none"}`,
          color: `${task.completed ? "#535252" : "#000"}`
        }}
        >{task.title}</span>
      </div>

      <div className={style["list-manage"]}>
        <span>
          {task.priority === "high" && "🔴 High"}
          {task.priority === "medium" && "🟡 Medium"}
          {task.priority === "low" && "🟢 Low"}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
