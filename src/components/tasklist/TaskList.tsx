import type { Task } from '../../types/task';
import TaskItem from '../taskitem/TaskItem';
import style from './tasklist.module.css';

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  // TODO: Handle empty state (show message when no tasks)
  // TODO: Map over tasks and render TaskItem for each
  // Hint: Don't forget the key prop when mapping
  
  return (
    <div>
      <div className={style["sort-tab"]}>
        <button className={style["active"]}>All</button>
        <button className={style[""]}>Active</button>
        <button className={style[""]}>Completed</button>
      </div>

      <TaskItem />
    </div>
  );
}

export default TaskList;