
import React, { useState } from "react";

function TaskTracker() {

  const [task, setTask] = useState({
    id: 101,
    title: "Complete Assessment",
    details: { priority: "High", isCompleted: false }
  });

  // Destructuring
  const { title, details } = task;
  const { priority, isCompleted } = details;

  // Input change function
  const handleChange = (e) => {
    setTask({
      ...task,
      title: e.target.value
    });
  };

  // Mark as done button
  const markDone = () => {
    setTask({
      ...task,
      details: {
        ...details,
        isCompleted: true
      }
    });
  };

  return (
    <div
      style={{
        border: "2px solid blue",
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        textAlign: "center",
        backgroundColor: isCompleted ? "lightblack" : "lightblue"
      }}
    >
      <h2>Task: {title}</h2>

      {priority === "High" && <span style={{color:"red",fontWeight:"bold"}}>URGENT!</span>}

      <br /><br />

      <input
        type="text"
        value={title}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={markDone}>Mark as Done</button>
    </div>
  );
}

export default TaskTracker;





