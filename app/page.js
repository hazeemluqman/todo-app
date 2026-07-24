"use client";

import { useState } from "react";
import TodoForm from "@/components/TodoForm";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  function addTask(task) {
    const newTask = {
      id: Date.now(),
      title: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  return (
    <main>
      <h1>My Todo App</h1>

      <TodoForm addTask={addTask} />

      <h2>Tasks:</h2>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
