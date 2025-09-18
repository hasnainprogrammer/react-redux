import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./taskSlice";
import ListTasks from "./ListTasks";
import { logout } from "../authentication/authSlice";

function AddTask() {
  const [taskText, setTaskText] = useState("");

  const username = useSelector((state) => state.authentication.username);
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (taskText !== "") {
      dispatch(addTask(taskText));
      setTaskText("");
    }
  }
  function handleLogout(e) {
    e.preventDefault();
    dispatch(logout());
  }

  return (
    <div style={{ width: "50%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <h2>Welcome, {username}</h2>
        <a href="" onClick={handleLogout}>
          Logout
        </a>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ margin: "15px 0" }}>
          <label style={{ marginRight: "5px" }}>Task</label>
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
        </div>
        <button type="submit">Add Task</button>
      </form>
      <br />

      <ListTasks />
    </div>
  );
}

export default AddTask;
