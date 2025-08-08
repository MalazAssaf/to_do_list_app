import ToDoTask from "./ToDoTask";
import NavBar from "./NavBar";
import { useTheme } from "@mui/material/styles";

export default function ToDoBox() {
  const theme = useTheme();

  return (
    <div
      style={{
        maxHeight: "80vh",
        background: "white",
        width: "500px",
        margin: "0 20px",
        borderRadius: "10px",
        fontFamily: theme.typography.fontFamily,
        color: "rgba(0,0,0,0.87)",
        overflow: "scroll",
      }}
    >
      <h1 style={{ fontSize: "60px", margin: "0" }}>مهامي</h1>
      <hr style={{ marginBottom: "20px" }}></hr>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <NavBar />
        <ToDoTask />
      </div>
    </div>
  );
}
