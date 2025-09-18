import { useDispatch, useSelector } from "react-redux";
import { deleteTask } from "./taskSlice";

function ListTasks() {
  const tasks = useSelector((state) => state.task.tasks);
  const dispatch = useDispatch();

  function handleTaskDelete(taskIndex) {
    if (confirm("are you sure you want to delete this task?")) {
      dispatch(deleteTask(taskIndex));
    }
  }

  return (
    <>
      {tasks.map((task, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "20px 0",
          }}
        >
          <li>{task}</li>
          <button onClick={() => handleTaskDelete(index)}>delete</button>
          <br />
        </div>
      ))}
    </>
  );
}

export default ListTasks;
