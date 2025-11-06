import Todo from "./components/Todo/Todo";
import "./App.css";
import { useState } from "react";

function App() {
  const [taskList, setTaskList] = useState([]);
  const [input, setInput] = useState("");

  function handleChange(e) {
    setInput(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (input === "") return;

    const newTask = { id: taskList.length + 1, todo: input, completed: false };
    setTaskList([...taskList, newTask]);

    setInput("");
  }
  function handleResetTaskList() {
    setTaskList([]);
  }
  function handleDeleteTask(e) {
    setTaskList(taskList.filter((task) => task.id !== Number(e.target.id)));
  }

  function handleTaskDone(e) {
    const temp = [...taskList];
    temp.map((task) => {
      if (task.id === Number(e.target.id)) task.completed = !task.completed;
    });
    setTaskList(temp);
  }
  return (
    <div>
      <h1 style={{ textAlign: "center", fontSize: "large", marginTop: "50px" }}>
        My TODO APP
      </h1>
      <div className="container">
        <p>
          <i>
            "It is never too late to be what you might have been." — C.S. Lewis
          </i>
        </p>
        <div>
          <form onSubmit={handleSubmit}>
            <input
              className="task-input"
              type="text"
              name="todo"
              onChange={handleChange}
              value={input}
              placeholder="add items"
            />
            <button className="submit-button" type="submit">
              Add
            </button>
            <button
              className="reset-button"
              type="reset"
              onClick={handleResetTaskList}
            >
              Reset
            </button>
          </form>
        </div>
        <Todo
          className="task-list"
          tasks={taskList}
          onDelete={handleDeleteTask}
          onMarkedDone={handleTaskDone}
        />
      </div>
    </div>
  );
}

export default App;
