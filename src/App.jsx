import { useDispatch, useSelector } from "react-redux";
import Login from "./features/authentication/Login";
import AddTask from "./features/task/AddTask";
import { useEffect } from "react";
import { fetchPosts } from "./features/task/taskSlice";

function App() {
  const auth = useSelector((state) => state.authentication);

  const dispatch = useDispatch();

  useEffect(() => {
    console.log("effect called");
    async function getPosts() {
      const data = await dispatch(fetchPosts());
      console.log(data);
    }
    getPosts();
  }, []);
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {!auth.loggedIn && <Login />}
      {auth.loggedIn && <AddTask />}
    </div>
  );
}

export default App;
