import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ModalComponent from "./ModalComponent";

export default function AddNewTask() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedTaskIdForDelete, setSelectedTaskIdForDelete] = useState(null);
  const [selectedTaskIdForEdit, setSelectedTaskIdForEdit] = useState(null);

  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      title: inputValue,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  };

  function handleDeleteTask(id) {
    setTasks([...tasks.filter((task) => task.id !== id)]);
  }
  // Handling Completing Click
  // function handlingCompletingClick(id) {
  //   setTasks(
  //     tasks.map((task) =>
  //       task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
  //     )
  //   );
  // }

  return (
    <Stack
      direction="column"
      spacing={2}
      sx={{
        justifyContent: "space-evenly",
        width: "100%",
        margin: "20px",
      }}
    >
      {tasks.map((task) => {
        return (
          <Box
            key={task.id}
            sx={{
              height: "80px",
              width: "90%",
              padding: "0 10px",
              margin: "10px auto !important",
              bgcolor: "rgb(40 53 147)",
              color: "white",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: 1,
              boxShadow: 3,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              // '&:hover': {
              //   transform: 'scaleY(1.25)',
              //   boxShadow: 6,
              // },
            }}
          >
            <Typography variant="h6">{task.title}</Typography>

            <Typography variant="h6">
              <div
                style={{
                  display: "flex",
                  gap: "5px",
                  justifyContent: "flex-start",
                }}
              >
                <Button
                  variant="outlined"
                  style={{
                    background: "white",
                    border: "3px solid rgb(139, 195, 74)",
                    borderRadius: "50%",
                    minWidth: "35px",
                    padding: "5px",
                  }}
                >
                  <CheckIcon style={{ color: "rgb(139, 195, 74)" }} />
                </Button>

                <Button
                  variant="outlined"
                  style={{
                    background: "white",
                    border: "3px solid rgb(23, 105, 170)",
                    borderRadius: "50%",
                    minWidth: "35px",
                    padding: "5px",
                  }}
                  onClick={() => setSelectedTaskIdForEdit(task.id)}
                >
                  <EditOutlinedIcon style={{ color: "rgb(178, 60, 23)" }} />
                </Button>
                {selectedTaskIdForEdit === task.id && (
                  <ModalComponent
                    title="تعديل مهمة"
                    closeTitle="إغلاق"
                    confirmTitle="تأكيد"
                    DeleteTask={() => handleDeleteTask(task.id)}
                    handleClose={() => setSelectedTaskIdForEdit(null)}
                  >
                    <TextField
                      id="standard-basic"
                      label="عنوان المهمة"
                      variant="standard"
                      style={{ width: "100%", marginBottom: "10px" }}
                    />
                    <TextField
                      id="standard-basic"
                      label="التفاصيل"
                      variant="standard"
                      style={{ width: "100%" }}
                    />
                  </ModalComponent>
                )}

                <Button
                  variant="outlined"
                  style={{
                    background: "white",
                    border: "3px solid rgb(178 60 23)",
                    borderRadius: "50%",
                    minWidth: "35px",
                    padding: "5px",
                  }}
                  onClick={() => setSelectedTaskIdForDelete(task.id)}
                >
                  <DeleteOutlineIcon />
                </Button>
                {selectedTaskIdForDelete === task.id && (
                  <ModalComponent
                    title="هل أنت متأكد من رغبتك في حذف المهمة؟"
                    closeTitle="إغلاق"
                    confirmTitle="نعم، قم بالحذف"
                    DeleteTask={() => handleDeleteTask(task.id)}
                    handleClose={() => setSelectedTaskIdForDelete(null)}
                  >
                    لا يمكنك التراجع عن الحذف بعد إتمامه
                  </ModalComponent>
                )}
              </div>
            </Typography>
          </Box>
        );
      })}

      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          width: "100%",
          margin: "20px",
        }}
      >
        <TextField
          value={inputValue}
          onChange={(event) => {
            setInputValue(event.target.value);
          }}
          id="outlined-basic"
          label="عنوان المهمة"
          variant="outlined"
          color="primary"
          style={{ width: "60%" }}
        />
        <Button
          onClick={handleAddTask}
          variant="contained"
          style={{
            fontSize: "20px",
            width: "30%",
            color: "white",
            background: "primary",
            margin: "0",
          }}
          disabled={inputValue.length > 0 ? false : true} // Connecting it with input state
        >
          اضافة
        </Button>
      </Stack>
    </Stack>
  );
}
