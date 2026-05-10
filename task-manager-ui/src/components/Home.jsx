import React from "react";
import {Link} from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Task Manager Application</h1>
      <p>Welcome to Task Manager</p>
      <div style={{ marginTop: "30px" }}>

                      <Link to="/create-task">
                          <button style={{ marginRight: "20px", padding: "10px" }}>
                              Create Task
                          </button>
                      </Link>

                      <Link to="/tasks">
                          <button style={{ padding: "10px" }}>
                              Show Tasks
                          </button>
                      </Link>

                  </div>

    </div>
  );
}

export default Home;