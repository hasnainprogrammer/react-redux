import { configureStore } from "@reduxjs/toolkit";
import authenticationReducer from "./features/authentication/authSlice";
import taskReducer from "./features/task/taskSlice";

const store = configureStore({
  reducer: {
    authentication: authenticationReducer,
    task: taskReducer,
  },
});

export default store;
