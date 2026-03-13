import { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import TaskCard from "../components/TaskCard";
import CreateTask from "../components/CreateTask";
import "./Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

useEffect(() => {
  getTasks().then(res => {
    console.log(res.data);
    setTasks(res.data.content);
  });
}, []);

  // add new task to state
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
    setShowForm(false);
  };

  return (
    <div>

      <h2>Task Board</h2>

      <button
        className="add-task-btn"
        onClick={() => setShowForm(!showForm)}
      >
        + Create Task
      </button>

      {showForm && <CreateTask onAdd={handleAddTask} />}

      <div className="board">

        <div className="column">
          <h3>Todo</h3>
          {tasks.filter(t => t.status === "TODO").map(task => (
            <TaskCard key={task._id || task.id} task={task}/>
          ))}
        </div>

        <div className="column">
          <h3>In Progress</h3>
          {tasks.filter(t => t.status === "IN_PROGRESS").map(task => (
            <TaskCard key={task._id || task.id} task={task}/>
          ))}
        </div>

        <div className="column">
          <h3>Done</h3>
          {tasks.filter(t => t.status === "DONE").map(task => (
            <TaskCard key={task._id || task.id} task={task}/>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;