import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

export default function AddNewTask() {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        justifyContent: "space-evenly",
        width: "100%",
        margin: "20px",
      }}
    >
      <TextField
        id="outlined-basic"
        label="عنوان المهمة"
        variant="outlined"
        color="primary"
        style={{ width: "60%" }}
      />
      <Button
        variant="contained"
        style={{
          fontSize: "20px",
          width: "30%",
          color: "white",
          background: "primary",
        }}
      >
        اضافة
      </Button>
    </Stack>
  );
}
