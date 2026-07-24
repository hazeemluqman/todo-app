"use client";

import { useState } from "react";

export default function TodoForm() {
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    console.log(task);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}
