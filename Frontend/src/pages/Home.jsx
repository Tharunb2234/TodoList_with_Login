import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Home(){
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [editId, setEditId] = useState(null)
  const [msg, setMsg] = useState('')

  // Fetch all todos when page loads
  useEffect(()=>{
    const fetchTodos = async () => {
      try {
        const res = await api.get('/todos')
        setTodos(res.data)
      } catch (err) {
        console.error(err)
        setMsg('Error loading todos')
      }
    }
    fetchTodos()
  },[])

  // Create or update todo
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return

    try {
      if (editId) {
        // update existing todo
        const res = await api.put(`/todos/${editId}`, { text })
        setTodos(todos.map(t => t._id === editId ? res.data : t))
        setEditId(null)
        setText('')
      } else {
        // create new todo
        const res = await api.post('/todos', { text })
        setTodos([res.data, ...todos])
        setText('')
      }
    } catch (err) {
      console.error(err)
      setMsg('Error saving todo')
    }
  }

  // Edit todo
  const handleEdit = (id, currentText) => {
    setEditId(id)
    setText(currentText)
  }

  // Delete todo
  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`)
      setTodos(todos.filter(t => t._id !== id))
    } catch (err) {
      console.error(err)
      setMsg('Error deleting todo')
    }
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return (
    <div className="card" style={{ width: '400px' }}>
      <h2>Your Todo List</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder={editId ? 'Edit todo...' : 'Add new todo...'}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
      </form>

      {msg && <p className="msg">{msg}</p>}

      <ul style={{ listStyle: 'none', padding: '0', marginTop: '15px' }}>
        {todos.map(todo => (
          <li key={todo._id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px',
            alignItems: 'center'
          }}>
            <span style={{ color: 'black' }}>{todo.text}</span>
            <div>
              <button
                onClick={() => handleEdit(todo._id, todo.text)}
                style={{
                  background: '#60a5fa',
                  color: '#04121e',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '4px 8px',
                  marginRight: '5px'
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(todo._id)}
                style={{
                  background: 'red',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '4px 8px'
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button onClick={handleLogout} style={{ marginTop: '20px' }}>Logout</button>
    </div>
  )
}
