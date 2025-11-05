// import Task from '../tasks/index';
import './Todo.css'


export default function Todo({tasks,onDelete,onMarkedDone}) {
    return <ul className="tasks-list">
        {tasks.map((task) => 
            <div key={task.id} className="task">
                <li id={task.id} onClick={onMarkedDone} className={task.completed ? "task-done" : "task-not-done"}>
                    {task.todo}
                </li>
                    <span id={task.id} className='delete-button' onClick={onDelete}>❌</span>
            </div>
        
         )}
    </ul>
}