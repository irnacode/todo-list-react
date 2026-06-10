import { useState, useEffect } from "react";
import "./App.css";

function App() {
   //
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  useEffect(() => {
  const storedTodos = localStorage.getItem("todos");

  console.log("Data dari localStorage:", storedTodos);

  if (storedTodos) {
    setTodos(JSON.parse(storedTodos));
  }
}, []);

  useEffect(() => {
  console.log("Menyimpan:", todos);

  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
  const addTodo = () => {
  if (input.trim() === "") return;

  const newTodo = {
    id: Date.now(),
    text: input,
    completed: false,
  };

  setTodos([...todos, newTodo]);
  setInput("");
};

const deleteTodo = (id) => {
  const updatedTodos = todos.filter((t) => t.id !== id);
  setTodos(updatedTodos);
};
  return (
    <div className="app">
      <h1>My Todo List</h1>

      <input
        type="text"
        placeholder="Masukkan tugas..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTodo}>Tambah</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => {
  const updatedTodos = todos.map((t) =>
    t.id === todo.id ? { ...t, completed: !t.completed } : t
  );

  setTodos(updatedTodos);
}}
            />
            <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}> 
            {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>deleted</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;