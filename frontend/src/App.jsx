import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const addTodo = () => {
    if (!text.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text,
          completed: false,
        },
      ]);
    }

    setText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="container">
      <div className="todo-box">
        <h1>Todo App</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter Todo"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={addTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {todos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <div className="left">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />

              <span
                className={
                  todo.completed ? "completed" : ""
                }
              >
                {todo.text}
              </span>
            </div>

            <div className="buttons">
              <button
                className="edit-btn"
                onClick={() => editTodo(todo)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;