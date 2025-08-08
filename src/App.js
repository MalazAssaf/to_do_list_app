import "./App.css";
import ToDoBox from "./Components/ToDoBox";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { pink, red } from "@mui/material/colors";
import "@fontsource/alexandria";
import { useState, useEffect } from "react";
import { TaskContext } from "./UseContexts/TaskContext";
import { SelectedUseContext } from "./UseContexts/SelectedUseContext";
import SnackBar from "./Components/SnackBar";
import { ToastContext } from "./UseContexts/ToastContext";

// Setting the Theme
const theme = createTheme({
  palette: {
    primary: {
      main: red[500],
      contrastText: "#fff",
    },
    secondary: {
      main: pink[100],
    },
  },
  typography: {
    fontFamily: '"Alex", serif',
  },
});

function App() {
  // Setting the value of the task from the local storage when rendering
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  // Using useEffect to change the tasks in the local storage whenever a change occurrs
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [selected, setSelected] = useState("all");

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <ThemeProvider theme={theme}>
      <TaskContext.Provider value={[tasks, setTasks]}>
        <SelectedUseContext.Provider value={[selected, setSelected]}>
          <ToastContext value={{ showHideToast }}>
            <div
              className="App"
              style={{
                direction: "rtl",
                backgroundColor: "rgb(25, 27, 31)",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ToDoBox />
            </div>
            <SnackBar open={open} message={message} />
          </ToastContext>
        </SelectedUseContext.Provider>
      </TaskContext.Provider>
    </ThemeProvider>
  );
}

export default App;
