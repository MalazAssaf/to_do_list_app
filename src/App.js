import "./App.css";
import { Route, Routes } from "react-router-dom";
import ToDoBox from "./Components/ToDoBox";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { pink, red } from "@mui/material/colors";
import "@fontsource/alexandria";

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
    fontFamily: '"Alexandria", serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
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
    </ThemeProvider>
  );
}

export default App;
