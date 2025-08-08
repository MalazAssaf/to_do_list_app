import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useContext, useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ModalComponent from "./ModalComponent";
import { TaskContext } from "../UseContexts/TaskContext";
import { SelectedUseContext } from "../UseContexts/SelectedUseContext";
import { ToastContext } from "../UseContexts/ToastContext";

export default function ToDoTask() {
  // Use Contexts
  const [tasks, setTasks] = useContext(TaskContext);
  const [selected] = useContext(SelectedUseContext);
  const { showHideToast } = useContext(ToastContext);

  // Use State
  const [inputValue, setInputValue] = useState("");
  const [selectedTaskIdForDelete, setSelectedTaskIdForDelete] = useState(null);
  const [selectedTaskIdForEdit, setSelectedTaskIdForEdit] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
  });

  // Filtering the Tasks based on completing state
  let selectedTasks;
  // Refactoring -> Using Use Memo to cache the computation
  // instead of re-computing them whenever a rerender occurrs
  const completedTasks = useMemo(() => {
    return tasks.filter((task) => task.isCompleted);
  }, [tasks]);

  const notCompletedTasks = useMemo(() => {
    return tasks.filter((task) => !task.isCompleted);
  }, [tasks]);
  switch (selected) {
    case 1:
      selectedTasks = tasks;
      break;
    case 2:
      selectedTasks = completedTasks;
      break;
    case 3:
      selectedTasks = notCompletedTasks;
      break;
    default:
      selectedTasks = [...tasks];
  }

  // Handling Functions
  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      title: inputValue,
      description: "",
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
    showHideToast("تمت اضافة المهمة بنجاح");
    setInputValue("");
  };

  function handleDeleteTask(id) {
    setTasks([...tasks.filter((task) => task.id !== id)]);
    showHideToast("تم الحذف بنجاح");
  }

  function handleEditTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: editData.title,
              description: editData.description,
            }
          : task
      )
    );
    showHideToast("تم تعديل المهمة بنجاح");
    setSelectedTaskIdForEdit(null); // Closing edit modal
  }

  function handlingCompletingClick(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
    showHideToast("تم تعديل حالة المهمة بنجاح");
  }

  // ======== Handling Functions =========

  return (
    <Stack
      direction="column"
      spacing={2}
      sx={{
        justifyContent: "space-evenly",
        width: "100%",
        margin: "20px 0",
      }}
    >
      {selectedTasks.map((task) => {
        return (
          <Box
            className="ToDoTask"
            key={task.id}
            sx={{
              padding: "16px",
              overflow: "hidden",
              width: "88%",
              margin: "10px auto !important",
              bgcolor: "rgb(40 53 147)",
              color: "white",
              borderRadius: 1,
            }}
          >
            <Box sx={{ transform: "scale(1)", transition: "none" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    textDecoration: task.isCompleted ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </Typography>

                <Typography variant="h6">
                  <div
                    style={{
                      display: "flex",
                      gap: "5px",
                      justifyContent: "flex-start",
                    }}
                  >
                    <Button
                      className="icon"
                      variant="outlined"
                      style={{
                        background: task.isCompleted
                          ? "rgb(139, 195, 74)"
                          : "white",
                        border: "3px solid rgb(139, 195, 74)",
                        borderRadius: "50%",
                        minWidth: "35px",
                        padding: "5px",
                      }}
                      onClick={() => handlingCompletingClick(task.id)}
                    >
                      <CheckIcon
                        style={{
                          color: task.isCompleted
                            ? "white"
                            : "rgb(139, 195, 74)",
                        }}
                      />
                    </Button>

                    <Button
                      className="icon"
                      variant="outlined"
                      style={{
                        background: "white",
                        border: "3px solid rgb(23, 105, 170)",
                        borderRadius: "50%",
                        minWidth: "35px",
                        padding: "5px",
                      }}
                      onClick={() => {
                        setSelectedTaskIdForEdit(task.id);
                        setEditData({
                          title: task.title,
                          description: task.description,
                        });
                      }}
                    >
                      <EditOutlinedIcon style={{ color: "rgb(178, 60, 23)" }} />
                    </Button>
                    {selectedTaskIdForEdit === task.id && (
                      <ModalComponent
                        title="تعديل مهمة"
                        closeTitle="إغلاق"
                        confirmTitle="تأكيد"
                        handleAction={() => handleEditTask(task.id)}
                        handleClose={() => {
                          setSelectedTaskIdForEdit(null);
                        }}
                      >
                        <TextField
                          id="standard-basic"
                          label="عنوان المهمة"
                          variant="standard"
                          style={{ width: "100%", marginBottom: "10px" }}
                          value={editData.title}
                          onChange={(event) => {
                            setEditData({
                              ...editData,
                              title: event.target.value,
                            });
                          }}
                        />
                        <TextField
                          id="standard-basic"
                          label="التفاصيل"
                          variant="standard"
                          style={{ width: "100%" }}
                          value={editData.description}
                          onChange={(event) => {
                            setEditData({
                              ...editData,
                              description: event.target.value,
                            });
                          }}
                        />
                      </ModalComponent>
                    )}

                    <Button
                      className="icon"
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
                        handleAction={() => handleDeleteTask(task.id)}
                        handleClose={() => setSelectedTaskIdForDelete(null)}
                      >
                        لا يمكنك التراجع عن الحذف بعد إتمامه
                      </ModalComponent>
                    )}
                  </div>
                </Typography>
              </div>

              <p
                style={{
                  margin: 0,
                  textAlign: "right",
                  color: "#c8c8c8",
                  fontSize: "12px",
                }}
              >
                {task.description}
              </p>
            </Box>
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
            width: "30%",
            color: "rba(166,166,166)",
            background: "primary",
            margin: "0",
          }}
          disabled={inputValue.length > 0 ? false : true} // Connecting it with input state
        >
          إضافة
        </Button>
      </Stack>
    </Stack>
  );
}
