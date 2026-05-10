import React, { useState } from "react";
import axios from "axios";

function CreateTask() {

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: ""
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const saveTask = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:8080/api/tasks/save-tasks", task);

    console.log("Task saved successfully");
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h1>Task Manager</h1>

      <form onSubmit={saveTask}>

        <input
          type="text"
          name="title"
          placeholder="Enter Task Title"
          value={task.title}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <textarea
          name="description"
          placeholder="Enter Description"
          value={task.description}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit">
          Save Task
        </button>

      </form>
    </div>
  );
}

export default CreateTask;
