export default function ToDoTaskReducer(currentState, action) {
  switch (action.type) {
    case "add":
      const newTask = {
        id: Date.now(),
        title: action.payload.title,
        description: "",
        isCompleted: false,
      };
      return [...currentState, newTask];
    case "delete":
      return [...currentState.filter((task) => task.id !== action.payload.id)];
    case "edit":
      return currentState.map((task) =>
        task.id === action.payload.id
          ? {
              ...task,
              title: action.payload.newTitle,
              description: action.payload.newDescription,
            }
          : task
      );
    case "toggleCompleted":
      return currentState.map((task) => {
        if (task.id === action.payload.id) {
          // Avoid Mutation Problem
          const updatedTask = { ...task, isCompleted: !task.isCompleted };
          return updatedTask;
        }
        return task;
      });
    default:
      throw Error("An error occurred: " + action.type);
  }
}
