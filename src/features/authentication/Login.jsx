import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "./authSlice";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (username === "admin" && password === "admin") {
      dispatch(login(username));
      setUsername("");
      setPassword("");
    } else {
      alert("invalid credentials");
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: "15px 0" }}>
          <label style={{ marginRight: "5px" }}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div style={{ margin: "15px 0" }}>
          <label style={{ marginRight: "5px" }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
