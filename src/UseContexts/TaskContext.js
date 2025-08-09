import { createContext, useContext } from "react";
import { useState, useEffect } from "react";

export const TaskContext = createContext([[], () => {}]);

export const TaskProvider = ({ children }) => {
  // Setting the value of the task from the local storage when rendering
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  // Using useEffect to change the tasks in the local storage whenever a change occurrs
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return <TaskContext value={[tasks, setTasks]}>{children}</TaskContext>;
};

export const useTaskContext = () => {
  return useContext(TaskContext);
};
