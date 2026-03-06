import TaskList from '../tasklist/TaskList';
import style from './taskCounter.module.css';

type TaskCounterProps = {
  total: number;
  remaining: number;
};

function TaskCounter({ total, remaining }: TaskCounterProps) {
  // : Show different messages based on total and remaining
  // - "No tasks yet" when total === 0
  // - "All done! 🎉" when remaining === 0
  // - "X of Y tasks remaining" otherwise
  
  return (
    <div className={style["container"]}>
      {total === 0 ? (
        <p>No tasks yet</p>
      ) : remaining === 0 ? (
        <p>All done! 🎉</p>
      ) : (
        <p>{remaining} of {total} task remaining</p>
      )}
    </div>
  )

}

export default TaskCounter;