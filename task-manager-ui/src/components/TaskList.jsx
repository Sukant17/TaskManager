import React, { useEffect, useState } from "react";
import axios from "axios";

function TaskList() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const result = await axios.get("http://localhost:8080/api/tasks");
    setTasks(result.data);
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:8080/api/tasks/delete/${id}`);
    loadTasks();
  };

   const updateTask = async (id,task) => {
      const response=await axios.put(`http://localhost:8080/api/tasks/update/${id}`,task);
      console.log(response.data);
    };

  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      <h1>All Tasks</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {
            tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>{task.priority}</td>
                <td>{task.dueDate}</td>

                <td>
                  <button
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                  <button
                      onClick={() => updateTask(task.id,task)}
                      >
                  Update
                  </button>
                </td>

              </tr>
            ))
          }

        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
