import "./App.css";
import ToDoBox from "./Components/ToDoBox";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { pink, red } from "@mui/material/colors";
import "@fontsource/alexandria";
import { TaskProvider } from "./UseContexts/TaskContext";
import { SelectorProvider } from "./UseContexts/SelectedContext";
import { ToastProvider } from "./UseContexts/ToastContext";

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
  return (
    <ThemeProvider theme={theme}>
      <TaskProvider>
        <SelectorProvider>
          <ToastProvider>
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
          </ToastProvider>
        </SelectorProvider>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
