import { useState } from 'react'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    if (!input.trim()) return
    const newTodo = { text: input, done: false }
    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleDone = (index) => {
    const newTodos = todos.map((todo, i) =>
      i === index ? { ...todo, done: !todo.done } : todo
    )
    setTodos(newTodos)
  }

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>To-Do List ✅</h2>

      <input
        value={input}
        placeholder="Tambah tugas..."
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTodo}>Tambah</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} style={{ display: "flex", gap: 10 }}>
            <span
              style={{
                textDecoration: todo.done ? "line-through" : "none",
                cursor: "pointer"
              }}
              onClick={() => toggleDone(index)}
            >
              {todo.text}
            </span>

            <button onClick={() => deleteTodo(index)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
