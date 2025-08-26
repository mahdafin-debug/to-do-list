import React, { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Add new todo
  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return; // Prevent empty todos
    setTodos([
      ...todos,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInput("");
  };

  // Toggle completed status
  const toggleCompleted = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Count of active (incomplete) todos
  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Todo List</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task"
          onKeyDown={e => {
            if (e.key === "Enter") addTodo();
          }}
          style={{ width: "70%", padding: 8 }}
        />
        <button onClick={addTodo} style={{ padding: 8, marginLeft: 8 }}>
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", paddingLeft: 0, marginTop: 20 }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 10,
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "gray" : "black"
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo.id)}
              style={{ marginRight: 10 }}
            />
            <span style={{ flexGrow: 1 }}>{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "4px 8px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
        <span>{activeCount} task{activeCount !== 1 ? "s" : ""} left</span>
        <button
          onClick={clearCompleted}
          disabled={todos.filter(todo => todo.completed).length === 0}
          style={{ cursor: "pointer" }}
        >
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default TodoList;