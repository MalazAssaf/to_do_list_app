import AddNewTask from "./AddNewTask";
import NavBar from "./NavBar";
import { useTheme } from "@mui/material/styles";

export default function ToDoBox() {
  const theme = useTheme();

  return (
    <div
      style={{
        background: "white",
        width: "35%",
        borderRadius: "10px",
        fontFamily: theme.typography.fontFamily,
        color: "rgba(0,0,0,0.87)",
      }}
    >
      <h1 style={{ fontSize: "70px", margin: "0" }}>مهامي</h1>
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
        <AddNewTask />
      </div>
    </div>
  );
}
