import { useState } from 'react';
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
  const [filter,setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const filterTasks = tasks.filter((task)=> {
    if(filter === 'active') return !task.completed
    if(filter === 'completed') return task.completed
    return true;
  })
  
  return (
    <div>
      <div className={style["sort-tab"]}>
        <button
          className={filter === 'all' ? style["active"] : ''}
          onClick={()=> setFilter('all')}
        >All</button>
        <button
          className={filter === 'active' ? style["active"] : ''}
          onClick={()=> setFilter('active')}
        >Active</button>
        <button
          className={filter === 'completed' ? style["active"] : ''}
          onClick={()=> setFilter('completed')}
        >Completed</button>
      </div>

      {filterTasks.length === 0 ? (
        <p>No tasks</p>
      ) :(
        filterTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;