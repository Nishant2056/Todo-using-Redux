// src/components/TodoApp.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, addTodo, deleteTodo } from "../Slice/TodoSlice.jsx";

const TodoApp = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.todos);

  useEffect(() => {
    const promise = dispatch(fetchTodos());
    return () => {
      promise.abort();
    };
  }, [dispatch]);

  const handleAdd = () => {
    if (text.trim()) {
      console.log("User Input:", text);
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Redux Todo App</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add</button>

      {loading && <p>Loading...</p>}

      <ul>
        {items.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
