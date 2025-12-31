import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../Slice/TodoSlice.jsx";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});
