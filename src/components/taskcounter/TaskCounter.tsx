import style from './taskCounter.module.css';

type TaskCounterProps = {
  total: number;
  remaining: number;
};

function TaskCounter({ total, remaining }: TaskCounterProps) {
  // TODO: Show different messages based on total and remaining
  // - "No tasks yet" when total === 0
  // - "All done! 🎉" when remaining === 0
  // - "X of Y tasks remaining" otherwise
  
  return <div className={style["container"]}>{
    <p>tasks remaining</p>
  }</div>;
}

export default TaskCounter;