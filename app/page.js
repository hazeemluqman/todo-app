"use client";

import { useState } from "react";
import TodoForm from "@/components/TodoForm";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  function addTask(task) {
    setTasks([...tasks, task]);
  }

  return (
    <main>
      <h1>My Todo App</h1>

      <TodoForm addTask={addTask} />

      <h2>Tasks:</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </main>
  );
}
