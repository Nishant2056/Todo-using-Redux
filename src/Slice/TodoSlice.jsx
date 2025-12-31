import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch todos from an external API
export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async (_, { signal }) => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5",
      { signal }
    );
    const data = await response.json();
    console.log("Fetched Todos:", data);
    return data;
  }
);

// Add a single todo (POST)
export const addTodo = createAsyncThunk("todos/addTodo", async (title) => {
  console.log("Adding Todo:", title);
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    body: JSON.stringify({
      title,
      completed: false,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  data.id = Math.floor(Math.random() * 100);
  console.log("Added Todo Response:", data);
  return data;
});

const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [], loading: false, error: null },
  reducers: {
    deleteTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        if (action.error.name !== "AbortError") {
          state.loading = false;
          state.error = action.error.message;
        }
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        // Prepend the new todo
        state.items.unshift(action.payload);
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const { deleteTodo } = todosSlice.actions;
export default todosSlice.reducer;
