import { createContext, useContext, useReducer } from "react";
import { useEffect } from "react";
import ToDoTaskReducer from "../reducers/ToDoTaskReducer";

export const TaskContext = createContext([]);

export const TaskProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(ToDoTaskReducer, [], () => {
    // Setting intial value from the local storage
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  // Using useEffect to change the tasks in the local storage whenever a change occurrs
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  return (
    <TaskContext.Provider value={[tasks, dispatch]}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  return useContext(TaskContext);
};
